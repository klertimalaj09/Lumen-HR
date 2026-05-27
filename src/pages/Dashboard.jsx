import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Briefcase, DollarSign, Activity, TrendingUp, ChevronRight, Clock, X } from 'lucide-react';

export default function Dashboard() {
  const [metrics, setMetrics] = useState({
    totalEmployees: 0,
    activeProjects: 0,
    totalBudget: 0,
    monthlyPayroll: 0
  });
  const [loading, setLoading] = useState(true);
  const [showAllActivities, setShowAllActivities] = useState(false);

  useEffect(() => {
    async function fetchMetrics() {
      try {
        setLoading(true);
        const [empRes, projRes, payRes] = await Promise.all([
          supabase.from('punonjesit').select('*', { count: 'exact', head: true }),
          supabase.from('projektet').select('buxheti'),
          // Fetch all payrolls to sum the total cost across all time
          supabase.from('pagat').select('paga_neto') 
        ]);

        const totalBudget = projRes.data?.reduce((acc, curr) => acc + Number(curr.buxheti), 0) || 0;
        const totalPayrollCosts = payRes.data?.reduce((acc, curr) => acc + Number(curr.paga_neto), 0) || 0;

        setMetrics({
          totalEmployees: empRes.count || 0,
          activeProjects: projRes.data?.length || 0,
          totalBudget: totalBudget,
          monthlyPayroll: totalPayrollCosts
        });
      } catch (err) {
        console.error("Error fetching metrics:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchMetrics();
  }, []);

  const formatCurrency = (amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  // Extended Activity Data
  const allActivities = [
    { id: 1, text: "Fushata Digjitale Verë u miratua nga CFO", time: "10 minuta më parë", type: "approval" },
    { id: 2, text: "5 punonjës të rinj u regjistruan në sistem", time: "1 orë më parë", type: "system" },
    { id: 3, text: "Migrimi në Cloud arriti milestone-in e 3-të", time: "3 orë më parë", type: "progress" },
    { id: 4, text: "Gjenerimi i listë-pagesave përfundoi me sukses", time: "Dje", type: "finance" },
    { id: 5, text: "Dritan Leka u caktua si Kryeinxhinier", time: "Dje", type: "hr" },
    { id: 6, text: "Buxheti i 'Rinovimi i Platformës' u rrit me 10%", time: "2 ditë më parë", type: "finance" },
    { id: 7, text: "Departamenti i Shitjeve hapi 3 pozicione të reja", time: "3 ditë më parë", type: "hr" },
    { id: 8, text: "Auditimi mujor i sigurisë përfundoi pa probleme", time: "1 javë më parë", type: "system" },
  ];

  // Dummy Chart Data (Performance)
  const chartData = [
    { month: 'Jan', value: 40, label: '$45k' },
    { month: 'Shk', value: 65, label: '$62k' },
    { month: 'Mar', value: 45, label: '$48k' },
    { month: 'Pri', value: 80, label: '$80k' },
    { month: 'Maj', value: 55, label: '$55k' },
    { month: 'Qer', value: 90, label: '$95k' },
    { month: 'Kor', value: 75, label: '$78k' },
  ];

  return (
    <div className="py-8 relative">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-12 border-b border-primary/10 pb-6 flex flex-col md:flex-row md:items-end justify-between"
      >
        <div>
          <h1 className="text-4xl font-serif text-primary mb-2">Pasqyra Qendrore</h1>
          <p className="text-muted-foreground text-sm tracking-wide">
            Një përmbledhje e performancës dhe operacioneve të kompanisë.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <span className="text-xs font-medium text-accent tracking-widest uppercase">Sistemi Aktiv</span>
        </div>
      </motion.div>

      {loading ? (
        <div className="flex justify-center items-center h-64"><div className="w-8 h-8 border-t-2 border-accent rounded-full animate-spin"></div></div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8">
          
          {/* Top Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div variants={itemVariants} className="bg-white/50 backdrop-blur-sm p-6 rounded-xl border border-primary/5 shadow-sm relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity"><Users className="w-32 h-32" /></div>
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase mb-1">Stafi Aktiv</p>
                <div className="flex items-end space-x-2">
                  <h2 className="text-4xl font-serif text-primary">{metrics.totalEmployees}</h2>
                  <span className="text-sm text-green-600 font-medium mb-1 flex items-center"><TrendingUp className="w-3 h-3 mr-1"/>+12%</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white/50 backdrop-blur-sm p-6 rounded-xl border border-primary/5 shadow-sm relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity"><Briefcase className="w-32 h-32" /></div>
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase mb-1">Projekte në Zbatim</p>
                <div className="flex items-end space-x-2">
                  <h2 className="text-4xl font-serif text-primary">{metrics.activeProjects}</h2>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white/50 backdrop-blur-sm p-6 rounded-xl border border-primary/5 shadow-sm relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity"><DollarSign className="w-32 h-32 text-accent" /></div>
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase mb-1">Buxheti i Projekteve</p>
                <div className="flex items-end space-x-2">
                  <h2 className="text-3xl font-serif text-accent">{formatCurrency(metrics.totalBudget)}</h2>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white/50 backdrop-blur-sm p-6 rounded-xl border border-primary/5 shadow-sm relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity"><Activity className="w-32 h-32 text-accent" /></div>
              <div className="relative z-10">
                <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase mb-1">Shpenzime Pagash (Total)</p>
                <div className="flex items-end space-x-2">
                  <h2 className="text-3xl font-serif text-primary">{formatCurrency(metrics.monthlyPayroll)}</h2>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Workflow & Activity Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-6">
            
            {/* Advanced Progress Chart */}
            <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/50 backdrop-blur-sm p-8 rounded-xl border border-primary/5 shadow-sm flex flex-col">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-serif text-primary">Performanca Operacionale</h3>
                <span className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full uppercase tracking-widest">Qarkullimi 2026</span>
              </div>
              
              <div className="flex-1 flex flex-col justify-end space-y-4 min-h-[200px]">
                {/* Visible Bar Chart */}
                <div className="flex items-end space-x-4 md:space-x-8 h-48 border-b border-primary/10 pb-2">
                  {chartData.map((data, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center group h-full justify-end">
                      <div 
                        className="w-full bg-accent/40 group-hover:bg-accent transition-colors rounded-t-md relative min-h-[20px]" 
                        style={{ height: `${data.value}%` }}
                      >
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-100 text-xs font-bold text-primary">
                          {data.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs font-medium text-muted-foreground uppercase tracking-widest px-2">
                  {chartData.map(data => (
                    <span key={data.month} className="flex-1 text-center">{data.month}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Activity Feed */}
            <motion.div variants={itemVariants} className="bg-white/50 backdrop-blur-sm p-8 rounded-xl border border-primary/5 shadow-sm flex flex-col">
              <h3 className="text-xl font-serif text-primary mb-6 flex items-center justify-between">
                Aktiviteti
                <span className="text-xs text-accent uppercase tracking-widest font-mono">Live</span>
              </h3>
              <div className="flex-1 space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/10 before:to-transparent">
                {allActivities.slice(0, 4).map((activity) => (
                  <div key={activity.id} className="relative flex items-start justify-between">
                    <div className="flex items-center absolute left-0 w-4 h-4 bg-background border-2 border-accent rounded-full z-10" />
                    <div className="ml-8">
                      <p className="text-sm text-primary">{activity.text}</p>
                      <div className="flex items-center text-xs text-muted-foreground mt-1">
                        <Clock className="w-3 h-3 mr-1" />
                        {activity.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setShowAllActivities(true)}
                className="w-full mt-6 py-3 flex items-center justify-center text-sm font-medium text-primary hover:text-accent border border-primary/10 hover:border-accent/30 rounded-lg transition-all group bg-primary/5 hover:bg-accent/5"
              >
                Shiko të gjitha <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* View All Activities Modal */}
      <AnimatePresence>
        {showAllActivities && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowAllActivities(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-2xl bg-background p-8 rounded-2xl shadow-2xl border border-primary/10 max-h-[80vh] flex flex-col"
            >
              <button onClick={() => setShowAllActivities(false)} className="absolute top-6 right-6 text-muted-foreground hover:text-primary transition-colors">
                <X className="w-6 h-6" />
              </button>
              
              <h2 className="text-2xl font-serif text-primary mb-6">Regjistri i Plotë i Aktiviteteve</h2>
              
              <div className="flex-1 overflow-y-auto pr-4 space-y-6 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px before:h-full before:w-0.5 before:bg-primary/10">
                {allActivities.map((activity) => (
                  <div key={activity.id} className="relative flex items-start">
                    <div className="absolute left-0 w-4 h-4 bg-background border-2 border-accent rounded-full z-10" />
                    <div className="ml-8 bg-primary/5 p-4 rounded-lg border border-primary/5 w-full hover:border-accent/30 transition-colors">
                      <p className="text-sm font-medium text-primary">{activity.text}</p>
                      <div className="flex items-center text-xs text-muted-foreground mt-2">
                        <Clock className="w-3 h-3 mr-1" />
                        {activity.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
