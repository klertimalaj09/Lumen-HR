import { NavLink } from 'react-router-dom';
import { Users, Building2, Briefcase, DollarSign, LayoutDashboard } from 'lucide-react';

const navItems = [
  { name: 'Faqja Kryesore', path: '/', icon: LayoutDashboard },
  { name: 'Departamentet', path: '/departments', icon: Building2 },
  { name: 'Punonjësit', path: '/employees', icon: Users },
  { name: 'Projektet', path: '/projects', icon: Briefcase },
  { name: 'Pagat', path: '/payroll', icon: DollarSign },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-primary text-primary-foreground h-screen flex flex-col fixed left-0 top-0 border-r border-accent/20">
      <div className="p-8 border-b border-accent/20">
        <h1 className="text-2xl font-serif text-accent tracking-wide">LUMEN HR</h1>
        <p className="text-xs text-muted-foreground mt-2 tracking-widest uppercase">Management Suite</p>
      </div>
      
      <nav className="flex-1 py-8 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-md transition-all duration-300 ${
                isActive
                  ? 'bg-accent/10 text-accent font-medium'
                  : 'text-muted-foreground hover:bg-accent/5 hover:text-primary-foreground'
              }`
            }
          >
            <item.icon className="w-5 h-5 stroke-[1.5]" />
            <span className="text-sm tracking-wide">{item.name}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-8 text-xs text-muted-foreground/60">
        &copy; {new Date().getFullYear()} Lumen Corp.
      </div>
    </aside>
  );
}
