import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Building2, Users, Plus, X, UserMinus, ShieldCheck, Edit3 } from 'lucide-react';
import AdminAuthModal from '../components/AdminAuthModal';

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [allEmployees, setAllEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Department Modal State
  const [selectedDept, setSelectedDept] = useState(null);
  const [deptEmployees, setDeptEmployees] = useState([]);
  
  // Adding Employee
  const [newEmpId, setNewEmpId] = useState('');
  
  // Editing Employee Role
  const [editingEmpId, setEditingEmpId] = useState(null);
  const [newRole, setNewRole] = useState('');

  // Auth Modal State
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingAction, setPendingAction] = useState(null); // { type: 'ADD' | 'REMOVE' | 'EDIT_ROLE', payload: any }
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      const [deptRes, empRes] = await Promise.all([
        supabase.from('departamentet').select('*').order('emri_departamentit', { ascending: true }),
        supabase.from('punonjesit').select('punonjesi_id, emri, mbiemri, roli_pozicioni, departamenti_id').order('emri', { ascending: true })
      ]);

      if (deptRes.error) throw deptRes.error;
      if (empRes.error) throw empRes.error;

      setDepartments(deptRes.data || []);
      setAllEmployees(empRes.data || []);
    } catch (err) {
      console.error("Error fetching departments:", err);
      setError("Nuk mund të ngarkonim të dhënat.");
    } finally {
      setLoading(false);
    }
  }

  const openDeptModal = (dept) => {
    setSelectedDept(dept);
    setDeptEmployees(allEmployees.filter(emp => emp.departamenti_id === dept.departamenti_id));
    setEditingEmpId(null);
    setNewEmpId('');
  };

  const refreshDeptData = async (deptId) => {
    const { data } = await supabase.from('punonjesit').select('punonjesi_id, emri, mbiemri, roli_pozicioni, departamenti_id').order('emri', { ascending: true });
    if (data) {
      setAllEmployees(data);
      setDeptEmployees(data.filter(emp => emp.departamenti_id === deptId));
    }
  };

  const handleAddClick = () => {
    if (!newEmpId) return;
    setPendingAction({ type: 'ADD', payload: { punonjesi_id: newEmpId } });
    setShowAuthModal(true);
  };

  const handleRemoveClick = (punonjesi_id) => {
    setPendingAction({ type: 'REMOVE', payload: { punonjesi_id } });
    setShowAuthModal(true);
  };

  const handleEditRoleClick = (emp) => {
    setEditingEmpId(emp.punonjesi_id);
    setNewRole(emp.roli_pozicioni);
  };

  const handleSaveRoleClick = (punonjesi_id) => {
    if (!newRole) return;
    setPendingAction({ type: 'EDIT_ROLE', payload: { punonjesi_id, roli_pozicioni: newRole } });
    setShowAuthModal(true);
  };

  const executePendingAction = async () => {
    if (!pendingAction || !selectedDept) return;
    setIsProcessing(true);

    try {
      if (pendingAction.type === 'ADD') {
        const { error } = await supabase.from('punonjesit')
          .update({ departamenti_id: selectedDept.departamenti_id })
          .eq('punonjesi_id', pendingAction.payload.punonjesi_id);
        if (error) throw error;
        setNewEmpId('');
      } 
      else if (pendingAction.type === 'REMOVE') {
        const { error } = await supabase.from('punonjesit')
          .update({ departamenti_id: null })
          .eq('punonjesi_id', pendingAction.payload.punonjesi_id);
        if (error) throw error;
      }
      else if (pendingAction.type === 'EDIT_ROLE') {
        const { error } = await supabase.from('punonjesit')
          .update({ roli_pozicioni: pendingAction.payload.roli_pozicioni })
          .eq('punonjesi_id', pendingAction.payload.punonjesi_id);
        if (error) throw error;
        setEditingEmpId(null);
      }
      
      await refreshDeptData(selectedDept.departamenti_id);
    } catch (err) {
      console.error("Action error:", err);
      alert("Gabim gjatë përditësimit në databazë.");
    } finally {
      setIsProcessing(false);
      setPendingAction(null);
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

  // Employees not in this department
  const availableEmployees = allEmployees.filter(emp => emp.departamenti_id !== selectedDept?.departamenti_id);

  return (
    <div className="py-8 relative">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-12 border-b border-primary/10 pb-6"
      >
        <h1 className="text-4xl font-serif text-primary mb-2">Departamentet</h1>
        <p className="text-muted-foreground text-sm tracking-wide">
          Klikoni mbi një departament për të menaxhuar stafin dhe rolet.
        </p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center h-64"><div className="w-8 h-8 border-t-2 border-accent rounded-full animate-spin"></div></div>
      ) : error ? (
        <div className="p-6 bg-red-50 text-red-600 rounded border border-red-100 font-medium">{error}</div>
      ) : departments.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-primary/20 rounded-lg"><p className="text-muted-foreground italic">Nuk ka asnjë departament.</p></div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => {
            const count = allEmployees.filter(e => e.departamenti_id === dept.departamenti_id).length;
            return (
              <motion.div
                key={dept.departamenti_id} variants={itemVariants} onClick={() => openDeptModal(dept)}
                className="group relative bg-white/50 backdrop-blur-sm p-8 rounded-xl border border-primary/5 hover:border-accent/30 shadow-sm hover:shadow-lg cursor-pointer transition-all duration-300"
              >
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Building2 className="w-24 h-24 text-primary" />
                </div>
                <div className="relative z-10">
                  <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent mb-6">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif text-primary mb-3 group-hover:text-accent transition-colors">
                    {dept.emri_departamentit}
                  </h3>
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4 mr-2 text-primary/40" />
                    <span>{dept.lokacioni}</span>
                  </div>
                  <div className="flex items-center text-sm text-primary/70 font-medium">
                    <Users className="w-4 h-4 mr-2 text-accent" />
                    <span>{count} Punonjës</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Department Management Modal */}
      <AnimatePresence>
        {selectedDept && !showAuthModal && (
          <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedDept(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-4xl bg-background p-8 rounded-2xl shadow-2xl border border-primary/10 max-h-[85vh] flex flex-col"
            >
              <button onClick={() => setSelectedDept(null)} className="absolute top-6 right-6 text-muted-foreground hover:text-primary"><X className="w-5 h-5" /></button>
              
              <div className="mb-8 border-b border-primary/10 pb-6">
                <h2 className="text-3xl font-serif text-primary mb-2">{selectedDept.emri_departamentit}</h2>
                <div className="flex items-center text-sm text-muted-foreground"><MapPin className="w-4 h-4 mr-1 text-accent"/> {selectedDept.lokacioni}</div>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 space-y-8">
                {/* Current Team */}
                <div>
                  <h3 className="text-xs font-bold tracking-widest text-primary/50 uppercase mb-4 flex items-center">
                    <Users className="w-4 h-4 mr-2" /> Stafi i Departamentit
                  </h3>
                  {deptEmployees.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">Nuk ka asnjë person në këtë departament.</p>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {deptEmployees.map((emp) => (
                        <div key={emp.punonjesi_id} className="flex flex-col p-4 rounded-xl bg-primary/5 border border-primary/10 hover:border-accent/30 transition-all">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="font-medium text-primary text-lg">{emp.emri} {emp.mbiemri}</p>
                              {editingEmpId !== emp.punonjesi_id && (
                                <p className="text-sm text-muted-foreground mt-0.5">{emp.roli_pozicioni}</p>
                              )}
                            </div>
                            <button 
                              onClick={() => handleRemoveClick(emp.punonjesi_id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors" title="Largo nga Departamenti"
                            >
                              <UserMinus className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Inline Role Editing */}
                          {editingEmpId === emp.punonjesi_id ? (
                            <div className="flex mt-2 items-center space-x-2">
                              <input 
                                type="text" value={newRole} onChange={(e) => setNewRole(e.target.value)}
                                className="flex-1 px-3 py-1.5 bg-background border border-primary/20 rounded focus:outline-none focus:border-accent text-sm"
                              />
                              <button onClick={() => handleSaveRoleClick(emp.punonjesi_id)} className="px-3 py-1.5 bg-primary text-primary-foreground text-xs rounded hover:bg-accent transition-colors">Ruaj</button>
                              <button onClick={() => setEditingEmpId(null)} className="px-3 py-1.5 text-muted-foreground text-xs hover:text-primary">Anulo</button>
                            </div>
                          ) : (
                            <button onClick={() => handleEditRoleClick(emp)} className="self-start flex items-center text-xs text-accent hover:text-primary mt-1 transition-colors">
                              <Edit3 className="w-3 h-3 mr-1" /> Ndrysho Rolin
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add New Employee to Dept */}
                <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                  <h3 className="text-xs font-bold tracking-widest text-primary/70 uppercase mb-4 flex items-center">
                    <Plus className="w-4 h-4 mr-2" /> Transfero Punonjës në këtë Departament
                  </h3>
                  <div className="flex flex-col sm:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                      <label className="block text-xs font-medium text-primary/60 uppercase mb-1.5">Zgjidh Punonjësin (Global)</label>
                      <select 
                        value={newEmpId} onChange={(e) => setNewEmpId(e.target.value)}
                        className="w-full px-4 py-2.5 bg-background border border-primary/20 rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-sm"
                      >
                        <option value="">-- Zgjidh nga Kompania --</option>
                        {availableEmployees.map(emp => (
                          <option key={emp.punonjesi_id} value={emp.punonjesi_id}>{emp.emri} {emp.mbiemri} ({emp.roli_pozicioni})</option>
                        ))}
                      </select>
                    </div>
                    <button 
                      onClick={handleAddClick} disabled={!newEmpId || isProcessing}
                      className="w-full sm:w-auto px-6 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-accent hover:text-soft-black transition-all disabled:opacity-50 flex items-center justify-center shrink-0"
                    >
                      <ShieldCheck className="w-4 h-4 mr-2" />
                      Autorizo Transferimin
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AdminAuthModal 
        isOpen={showAuthModal} 
        onClose={() => {
          setShowAuthModal(false);
          setPendingAction(null);
        }}
        onSuccess={executePendingAction}
      />
    </div>
  );
}
