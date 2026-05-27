import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Fingerprint, X, ScanFace } from 'lucide-react';

export default function AdminAuthModal({ isOpen, onClose, onSuccess }) {
  const [pin, setPin] = useState(['', '', '', '']);
  const [error, setError] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [biometricsAvailable, setBiometricsAvailable] = useState(false);
  const inputRefs = useRef([]);

  const CORRECT_PIN = '0000'; // The "Nuclear Code" fallback

  useEffect(() => {
    // Check if WebAuthn is supported and a platform authenticator (like Windows Hello) is available
    if (window.PublicKeyCredential) {
      PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
        .then((available) => setBiometricsAvailable(available))
        .catch(() => setBiometricsAvailable(false));
    }

    if (isOpen) {
      setPin(['', '', '', '']);
      setError(false);
      setIsVerifying(false);
      setTimeout(() => inputRefs.current[0]?.focus(), 100);
    }
  }, [isOpen]);

  const triggerWindowsHello = async () => {
    setIsVerifying(true);
    try {
      // We create a dummy challenge just to invoke the native Windows Hello dialog
      // This is perfect for a presentation without needing a complex backend Auth server.
      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);
      
      const userId = new Uint8Array(16);
      window.crypto.getRandomValues(userId);

      await navigator.credentials.create({
        publicKey: {
          challenge: challenge,
          rp: { name: "Lumen HR Management" },
          user: {
            id: userId,
            name: "admin",
            displayName: "System Administrator",
          },
          pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }],
          authenticatorSelection: {
            authenticatorAttachment: "platform", // Forces built-in authenticator (Windows Hello)
            userVerification: "required"
          },
          timeout: 60000
        }
      });

      // If promise resolves, Windows Hello was successful
      setIsVerifying(false);
      onSuccess();
      onClose();
    } catch (err) {
      console.warn("Windows Hello Cancelled or Failed:", err);
      // Fallback to PIN
      setError(true);
      setIsVerifying(false);
    }
  };

  const handleChange = (index, value) => {
    if (value && !/^\d+$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value.substring(value.length - 1);
    setPin(newPin);
    setError(false);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    if (value && index === 3 && newPin.every(digit => digit !== '')) {
      verifyPin(newPin.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const verifyPin = (enteredPin) => {
    setIsVerifying(true);
    setTimeout(() => {
      if (enteredPin === CORRECT_PIN) {
        setIsVerifying(false);
        onSuccess();
        onClose();
      } else {
        setError(true);
        setIsVerifying(false);
        setPin(['', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
          exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          className="absolute inset-0 bg-black/70"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={error ? { x: [-10, 10, -10, 10, 0] } : { opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
          className="relative w-full max-w-md overflow-hidden bg-soft-black border border-accent/30 p-10 rounded-2xl shadow-[0_0_50px_rgba(212,175,55,0.15)]"
        >
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-[60px] pointer-events-none" />
          
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-primary-foreground/50 hover:text-accent transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center relative z-10 text-primary-foreground">
            <div className="w-16 h-16 rounded-full border border-accent/40 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              {isVerifying ? (
                <Shield className="w-8 h-8 text-accent animate-pulse" />
              ) : (
                <Fingerprint className="w-8 h-8 text-accent" />
              )}
            </div>

            <h2 className="text-2xl font-serif text-accent tracking-widest uppercase mb-2">
              Autorizimi
            </h2>
            <p className="text-sm text-primary-foreground/60 mb-8 tracking-widest uppercase text-center">
              Kërkohet Konfirmim Sigurie
            </p>

            {biometricsAvailable && (
              <button 
                onClick={triggerWindowsHello}
                className="mb-8 flex items-center space-x-3 px-6 py-3 bg-accent/10 border border-accent/30 hover:bg-accent/20 rounded-lg transition-all shadow-[0_0_15px_rgba(212,175,55,0.1)] group"
              >
                <ScanFace className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium tracking-wide text-accent">Përdor Windows Hello</span>
              </button>
            )}

            <div className="flex items-center w-full mb-6">
              <div className="flex-1 border-t border-primary-foreground/10"></div>
              <span className="px-4 text-xs tracking-widest text-primary-foreground/40 uppercase">Ose PIN-in</span>
              <div className="flex-1 border-t border-primary-foreground/10"></div>
            </div>

            <div className="flex space-x-4 mb-8">
              {pin.map((digit, index) => (
                <motion.input
                  key={index}
                  ref={el => inputRefs.current[index] = el}
                  type="password"
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  disabled={isVerifying}
                  className={`w-14 h-16 bg-transparent border-b-2 text-center text-3xl font-mono focus:outline-none transition-colors ${
                    error ? 'border-red-500 text-red-500' : 
                    digit ? 'border-accent text-accent shadow-[0_4px_15px_rgba(212,175,55,0.3)]' : 'border-primary-foreground/20 text-primary-foreground'
                  }`}
                  animate={digit ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.2 }}
                />
              ))}
            </div>

            <div className="text-xs text-primary-foreground/30 font-mono tracking-widest flex items-center space-x-2">
              <span className="w-2 h-2 bg-accent/50 rounded-full animate-ping" />
              <span>SISTEMI I KODUAR</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
