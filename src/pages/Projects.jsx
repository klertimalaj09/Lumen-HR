import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, DollarSign, Briefcase, Users, Plus, X, UserMinus, ShieldCheck } from 'lucide-react';
import AdminAuthModal from '../components/AdminAuthModal';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [allEmployees, setAllEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Engagement Modal State
  const [selectedProject, setSelectedProject] = useState(null);
  const [engagedEmployees, setEngagedEmployees] = useState([]);
  const [newEngagement, setNewEngagement] = useState({ punonjesi_id: '', oret: 40 });
  const [isEngaging, setIsEngaging] = useState(false);

  // Auth Modal State for sensitive actions
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingAction, setPendingAction] = useState(null); // { type: 'ADD' | 'REMOVE', payload: any }

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      const [projRes, empRes] = await Promise.all([
        supabase.from('projektet').select('*').order('data_fillimit', { ascending: false }),
        supabase.from('punonjesit').select('punonjesi_id, emri, mbiemri, roli_pozicioni').order('emri', { ascending: true })
      ]);

      if (projRes.error) throw projRes.error;
      if (empRes.error) throw empRes.error;

      setProjects(projRes.data || []);
      setAllEmployees(empRes.data || []);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Nuk mund të ngarkonim të dhënat.");
    } finally {
      setLoading(false);
    }
  }

  const openProjectModal = async (project) => {
    setSelectedProject(project);
    fetchEngagedEmployees(project.projekti_id);
  };

  const fetchEngagedEmployees = async (projectId) => {
    try {
      const { data, error } = await supabase
        .from('punonjes_projekt')
        .select(`
          oret_e_punes_ne_jave,
          punonjesit (
            punonjesi_id,
            emri,
            mbiemri,
            roli_pozicioni
          )
        `)
        .eq('projekti_id', projectId);
      
      if (error) throw error;
      setEngagedEmployees(data || []);
    } catch (err) {
      console.error("Error fetching engaged:", err);
    }
  };

  const handleAddEngagementClick = () => {
    if (!newEngagement.punonjesi_id) return;
    setPendingAction({ type: 'ADD', payload: newEngagement });
    setShowAuthModal(true);
  };

  const handleRemoveEngagementClick = (punonjesi_id) => {
    setPendingAction({ type: 'REMOVE', payload: { punonjesi_id } });
    setShowAuthModal(true);
  };

  const executePendingAction = async () => {
    if (!pendingAction || !selectedProject) return;
    setIsEngaging(true);

    try {
      if (pendingAction.type === 'ADD') {
        const { error } = await supabase.from('punonjes_projekt').insert({
          projekti_id: selectedProject.projekti_id,
          punonjesi_id: pendingAction.payload.punonjesi_id,
          oret_e_punes_ne_jave: parseInt(pendingAction.payload.oret)
        });
        if (error) throw error;
        setNewEngagement({ punonjesi_id: '', oret: 40 });
      } 
      else if (pendingAction.type === 'REMOVE') {
        const { error } = await supabase.from('punonjes_projekt')
          .delete()
          .match({ 
            projekti_id: selectedProject.projekti_id, 
            punonjesi_id: pendingAction.payload.punonjesi_id 
          });
        if (error) throw error;
      }
      
      await fetchEngagedEmployees(selectedProject.projekti_id);
    } catch (err) {
      console.error("Action error:", err);
      alert("Nuk u mundësua përditësimi.");
    } finally {
      setIsEngaging(false);
      setPendingAction(null);
    }
  };

  const formatCurrency = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  const formatDate = (dateString) => dateString ? new Intl.DateTimeFormat('sq-AL', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateString)) : 'E pacaktuar';

  // Filter out employees already engaged to this project
  const availableEmployees = allEmployees.filter(emp => 
    !engagedEmployees.some(eng => eng.punonjesit.punonjesi_id === emp.punonjesi_id)
  );

  return (
    <div className="py-8 relative">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-12 border-b border-primary/10 pb-6"
      >
        <h1 className="text-4xl font-serif text-primary mb-2">Portofoli i Projekteve</h1>
        <p className="text-muted-foreground text-sm tracking-wide">
          Klikoni mbi një projekt për të menaxhuar stafin e angazhuar.
        </p>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center h-64"><div className="w-8 h-8 border-t-2 border-accent rounded-full animate-spin"></div></div>
      ) : error ? (
        <div className="p-6 bg-red-50 text-red-600 rounded border border-red-100 font-medium">{error}</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-primary/20 rounded-lg"><p className="text-muted-foreground italic">Nuk ka projekte.</p></div>
      ) : (
        <motion.div className="space-y-4">
          {projects.map((proj) => (
            <motion.div
              key={proj.projekti_id}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              onClick={() => openProjectModal(proj)}
              className="flex flex-col md:flex-row md:items-center justify-between bg-white/60 backdrop-blur-md p-6 rounded-xl border border-primary/5 hover:border-accent/40 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start md:items-center space-x-5 mb-4 md:mb-0">
                <div className="h-12 w-12 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                  <Briefcase className="w-5 h-5 text-primary/70 group-hover:text-accent transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-primary tracking-wide group-hover:text-accent transition-colors">
                    {proj.emri_projektit}
                  </h3>
                  <div className="flex items-center text-xs text-muted-foreground mt-2 space-x-4">
                    <div className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1.5 opacity-60" /> Fillimi: {formatDate(proj.data_fillimit)}</div>
                    {proj.data_perfundimit && <div className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1.5 opacity-60" /> Përfundimi: {formatDate(proj.data_perfundimit)}</div>}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end md:ml-6 pl-17 md:pl-0">
                <span className="text-xs text-muted-foreground tracking-widest uppercase mb-1">Buxheti i Aprovuar</span>
                <div className="flex items-center text-lg font-medium text-primary">
                  <DollarSign className="w-4 h-4 text-accent mr-1" />
                  {formatCurrency(proj.buxheti).replace('$', '')} USD
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Engagement Management Modal */}
      <AnimatePresence>
        {selectedProject && !showAuthModal && (
          <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-3xl bg-background p-8 rounded-2xl shadow-2xl border border-primary/10 max-h-[85vh] flex flex-col"
            >
              <button onClick={() => setSelectedProject(null)} className="absolute top-6 right-6 text-muted-foreground hover:text-primary"><X className="w-5 h-5" /></button>
              
              <div className="mb-8">
                <h2 className="text-2xl font-serif text-primary mb-1">Menaxhimi i Ekipit</h2>
                <p className="text-sm text-accent font-medium">{selectedProject.emri_projektit}</p>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 space-y-8">
                {/* Current Team */}
                <div>
                  <h3 className="text-xs font-bold tracking-widest text-primary/50 uppercase mb-4 flex items-center">
                    <Users className="w-4 h-4 mr-2" /> Stafi Aktual i Angazhuar
                  </h3>
                  {engagedEmployees.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">Nuk ka asnjë person të angazhuar në këtë projekt.</p>
                  ) : (
                    <div className="space-y-3">
                      {engagedEmployees.map((eng) => (
                        <div key={eng.punonjesit.punonjesi_id} className="flex items-center justify-between p-4 rounded-lg bg-primary/5 border border-primary/10">
                          <div>
                            <p className="font-medium text-primary">{eng.punonjesit.emri} {eng.punonjesit.mbiemri}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{eng.punonjesit.roli_pozicioni}</p>
                          </div>
                          <div className="flex items-center space-x-6">
                            <div className="text-sm text-primary/80"><span className="font-medium">{eng.oret_e_punes_ne_jave}</span> orë/javë</div>
                            <button 
                              onClick={() => handleRemoveEngagementClick(eng.punonjesit.punonjesi_id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors"
                              title="Hiq nga projekti"
                            >
                              <UserMinus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add New Engagement */}
                <div className="bg-primary/5 p-5 rounded-xl border border-primary/10">
                  <h3 className="text-xs font-bold tracking-widest text-primary/70 uppercase mb-4 flex items-center">
                    <Plus className="w-4 h-4 mr-2" /> Shto Angazhim të Ri
                  </h3>
                  <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                      <label className="block text-xs font-medium text-primary/60 uppercase mb-1.5">Zgjidh Punonjësin</label>
                      <select 
                        value={newEngagement.punonjesi_id}
                        onChange={(e) => setNewEngagement({...newEngagement, punonjesi_id: e.target.value})}
                        className="w-full px-4 py-2.5 bg-background border border-primary/20 rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-sm"
                      >
                        <option value="">-- Zgjidh --</option>
                        {availableEmployees.map(emp => (
                          <option key={emp.punonjesi_id} value={emp.punonjesi_id}>{emp.emri} {emp.mbiemri} ({emp.roli_pozicioni})</option>
                        ))}
                      </select>
                    </div>
                    <div className="w-full md:w-32">
                      <label className="block text-xs font-medium text-primary/60 uppercase mb-1.5">Orë/Javë</label>
                      <input 
                        type="number" min="1" max="60"
                        value={newEngagement.oret}
                        onChange={(e) => setNewEngagement({...newEngagement, oret: e.target.value})}
                        className="w-full px-4 py-2.5 bg-background border border-primary/20 rounded-lg focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-sm text-center"
                      />
                    </div>
                    <button 
                      onClick={handleAddEngagementClick}
                      disabled={!newEngagement.punonjesi_id || isEngaging}
                      className="w-full md:w-auto px-6 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-accent hover:text-soft-black transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shrink-0"
                    >
                      <ShieldCheck className="w-4 h-4 mr-2" />
                      Autorizo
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
