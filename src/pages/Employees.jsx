import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Briefcase, Building, Edit3, X, Check } from 'lucide-react';
import AdminAuthModal from '../components/AdminAuthModal';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Edit State
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [editForm, setEditForm] = useState({ roli_pozicioni: '', departamenti_id: '' });
  
  // Auth Modal State
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      const [empRes, deptRes] = await Promise.all([
        supabase
          .from('punonjesit')
          .select(`punonjesi_id, emri, mbiemri, email, roli_pozicioni, departamenti_id, departamentet (emri_departamentit)`)
          .order('emri', { ascending: true }),
        supabase.from('departamentet').select('*')
      ]);

      if (empRes.error) throw empRes.error;
      if (deptRes.error) throw deptRes.error;

      setEmployees(empRes.data || []);
      setDepartments(deptRes.data || []);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Nuk mund të ngarkonim të dhënat.");
    } finally {
      setLoading(false);
    }
  }

  const openEditModal = (emp) => {
    setSelectedEmployee(emp);
    setEditForm({
      roli_pozicioni: emp.roli_pozicioni,
      departamenti_id: emp.departamenti_id || ''
    });
  };

  const handleSaveClick = () => {
    // Check if changes were actually made
    if (editForm.roli_pozicioni === selectedEmployee.roli_pozicioni && 
        editForm.departamenti_id === selectedEmployee.departamenti_id) {
      setSelectedEmployee(null);
      return;
    }
    // Prompt for password before saving
    setShowAuthModal(true);
  };

  const executeUpdate = async () => {
    try {
      const { error: updateError } = await supabase
        .from('punonjesit')
        .update({
          roli_pozicioni: editForm.roli_pozicioni,
          departamenti_id: editForm.departamenti_id || null
        })
        .eq('punonjesi_id', selectedEmployee.punonjesi_id);

      if (updateError) throw updateError;
      
      // Refresh data
      await fetchData();
      setSelectedEmployee(null);
    } catch (err) {
      console.error("Error updating employee:", err);
      alert("Gabim gjatë përditësimit!");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="py-8 relative">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-12 border-b border-primary/10 pb-6"
      >
        <h1 className="text-4xl font-serif text-primary mb-2">Drejtoria e Punonjësve</h1>
        <p className="text-muted-foreground text-sm tracking-wide">
          Menaxhimi i stafit. Klikoni një punonjës për të ndryshuar rolin ose departamentin.
        </p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-8 h-8 border-t-2 border-accent rounded-full animate-spin"></div>
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 text-red-600 rounded border border-red-100 font-medium">
          {error}
        </div>
      ) : employees.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-primary/20 rounded-lg">
          <p className="text-muted-foreground italic">Nuk ka asnjë punonjës të regjistruar.</p>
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
              <tr className="border-b border-primary/10 bg-primary/5">
                <th className="py-5 px-6 font-serif text-sm tracking-widest text-primary uppercase">Emri dhe Mbiemri</th>
                <th className="py-5 px-6 font-serif text-sm tracking-widest text-primary uppercase">Roli / Pozicioni</th>
                <th className="py-5 px-6 font-serif text-sm tracking-widest text-primary uppercase">Departamenti</th>
                <th className="py-5 px-6 text-right"></th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <motion.tr 
                  key={emp.punonjesi_id} 
                  variants={itemVariants}
                  onClick={() => openEditModal(emp)}
                  className="border-b border-primary/5 hover:bg-accent/5 transition-colors group cursor-pointer"
                >
                  <td className="py-6 px-6">
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-serif text-lg">
                        {emp.emri?.[0]}{emp.mbiemri?.[0]}
                      </div>
                      <div>
                        <div className="font-medium text-primary text-lg">
                          {emp.emri} {emp.mbiemri}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground mt-1 space-x-1">
                          <Mail className="w-3 h-3" />
                          <span>{emp.email}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-6 px-6 align-middle">
                    <div className="flex items-center space-x-2 text-primary/80">
                      <Briefcase className="w-4 h-4 text-accent" />
                      <span>{emp.roli_pozicioni}</span>
                    </div>
                  </td>
                  <td className="py-6 px-6 align-middle">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-sm">
                      <Building className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-primary/70">{emp.departamentet?.emri_departamentit || 'I pacaktuar'}</span>
                    </div>
                  </td>
                  <td className="py-6 px-6 align-middle text-right opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-accent hover:bg-accent/10 rounded-full transition-colors">
                      <Edit3 className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* Edit Employee Modal */}
      <AnimatePresence>
        {selectedEmployee && !showAuthModal && (
          <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setSelectedEmployee(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg bg-background p-8 rounded-2xl shadow-2xl border border-primary/10"
            >
              <button onClick={() => setSelectedEmployee(null)} className="absolute top-6 right-6 text-muted-foreground hover:text-primary">
                <X className="w-5 h-5" />
              </button>
              
              <h2 className="text-2xl font-serif text-primary mb-1">Ndrysho të Dhënat</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Për: <span className="font-medium text-primary">{selectedEmployee.emri} {selectedEmployee.mbiemri}</span>
              </p>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-medium tracking-widest text-primary/70 uppercase mb-2">Roli / Pozicioni</label>
                  <input 
                    type="text" 
                    value={editForm.roli_pozicioni}
                    onChange={(e) => setEditForm({...editForm, roli_pozicioni: e.target.value})}
                    className="w-full px-4 py-3 bg-primary/5 border border-primary/10 rounded-lg focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all text-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium tracking-widest text-primary/70 uppercase mb-2">Departamenti</label>
                  <select 
                    value={editForm.departamenti_id}
                    onChange={(e) => setEditForm({...editForm, departamenti_id: e.target.value})}
                    className="w-full px-4 py-3 bg-primary/5 border border-primary/10 rounded-lg focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all text-primary appearance-none"
                  >
                    <option value="">-- Zgjidh Departamentin --</option>
                    {departments.map(d => (
                      <option key={d.departamenti_id} value={d.departamenti_id}>{d.emri_departamentit}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-8 flex justify-end space-x-3">
                <button 
                  onClick={() => setSelectedEmployee(null)}
                  className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  Anulo
                </button>
                <button 
                  onClick={handleSaveClick}
                  className="px-6 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-accent hover:text-soft-black transition-all shadow-md flex items-center"
                >
                  <Check className="w-4 h-4 mr-2" />
                  Ruaj Ndryshimet
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AdminAuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        onSuccess={executeUpdate}
      />
    </div>
  );
}
