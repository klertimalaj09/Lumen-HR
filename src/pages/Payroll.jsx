import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { motion } from 'framer-motion';
import { FileText, ArrowDownRight, ArrowUpRight, MinusCircle } from 'lucide-react';

export default function Payroll() {
  const [payroll, setPayroll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPayroll() {
      try {
        setLoading(true);
        const { data, error: fetchError } = await supabase
          .from('pagat')
          .select(`
            paga_id,
            muaji,
            viti,
            paga_baze,
            bonuse,
            zbritje_taksa,
            paga_neto,
            punonjesit (
              emri,
              mbiemri,
              roli_pozicioni
            )
          `)
          .order('viti', { ascending: false })
          .order('muaji', { ascending: false });

        if (fetchError) throw fetchError;
        setPayroll(data || []);
      } catch (err) {
        console.error("Error fetching payroll:", err);
        setError("Nuk mund të ngarkonim të dhënat e pagave.");
      } finally {
        setLoading(false);
      }
    }

    fetchPayroll();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getMonthName = (monthNumber) => {
    const date = new Date();
    date.setMonth(monthNumber - 1);
    return date.toLocaleString('sq-AL', { month: 'long' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="py-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-12 border-b border-primary/10 pb-6 flex flex-col md:flex-row md:items-end justify-between"
      >
        <div>
          <h1 className="text-4xl font-serif text-primary mb-2">Regjistri i Pagave</h1>
          <p className="text-muted-foreground text-sm tracking-wide">
            Pasqyrat financiare dhe kompensimet e stafit.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-2 text-primary font-serif">
          <FileText className="w-5 h-5 text-accent" />
          <span>Ledger Zytar</span>
        </div>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-8 h-8 border-t-2 border-accent rounded-full animate-spin"></div>
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 text-red-600 rounded border border-red-100 font-medium">
          {error}
        </div>
      ) : payroll.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-primary/20 rounded-lg">
          <p className="text-muted-foreground italic">Nuk ka asnjë fletë-pagesë të regjistruar.</p>
        </div>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="bg-white/50 backdrop-blur-sm rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-primary/5"
        >
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/10 bg-primary/5 text-primary">
                <th className="py-5 px-6 font-serif text-sm tracking-widest uppercase">Punonjësi & Periudha</th>
                <th className="py-5 px-6 font-serif text-sm tracking-widest uppercase text-right">Paga Bazë</th>
                <th className="py-5 px-6 font-serif text-sm tracking-widest uppercase text-right">Bonuse</th>
                <th className="py-5 px-6 font-serif text-sm tracking-widest uppercase text-right">Taksa / Zbritje</th>
                <th className="py-5 px-6 font-serif text-sm tracking-widest uppercase text-right bg-accent/5">Neto</th>
              </tr>
            </thead>
            <tbody>
              {payroll.map((pay) => (
                <motion.tr 
                  key={pay.paga_id} 
                  variants={itemVariants}
                  className="border-b border-primary/5 hover:bg-accent/5 transition-colors"
                >
                  <td className="py-5 px-6">
                    <div className="font-medium text-primary text-lg">
                      {pay.punonjesit?.emri} {pay.punonjesit?.mbiemri}
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground mt-1 capitalize tracking-wide">
                      {getMonthName(pay.muaji)} {pay.viti}
                      <span className="mx-2 opacity-30">•</span>
                      {pay.punonjesit?.roli_pozicioni}
                    </div>
                  </td>
                  <td className="py-5 px-6 text-right font-medium text-primary/80">
                    {formatCurrency(pay.paga_baze)}
                  </td>
                  <td className="py-5 px-6 text-right">
                    <div className="inline-flex items-center text-green-700/80 bg-green-50 px-2 py-1 rounded text-sm">
                      <ArrowUpRight className="w-3.5 h-3.5 mr-1" />
                      {formatCurrency(pay.bonuse)}
                    </div>
                  </td>
                  <td className="py-5 px-6 text-right">
                    <div className="inline-flex items-center text-red-700/80 bg-red-50 px-2 py-1 rounded text-sm">
                      <ArrowDownRight className="w-3.5 h-3.5 mr-1" />
                      {formatCurrency(pay.zbritje_taksa)}
                    </div>
                  </td>
                  <td className="py-5 px-6 text-right bg-accent/5 border-l border-accent/10">
                    <div className="font-serif text-xl text-primary font-semibold">
                      {formatCurrency(pay.paga_neto)}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  );
}
