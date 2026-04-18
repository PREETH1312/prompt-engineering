import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Headphones, 
  Smartphone, 
  Wrench, 
  PieChart, 
  Settings,
  ShieldCheck
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Customers', icon: Users, path: '/customers' },
  { name: 'Accessories', icon: Headphones, path: '/accessories' },
  { name: 'Second Hand Mobiles', icon: Smartphone, path: '/mobiles' },
  { name: 'Repairs', icon: Wrench, path: '/repairs' },
  { name: 'Analytics', icon: PieChart, path: '/analytics' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 glass-card m-4 fixed h-[calc(100vh-2rem)] flex flex-col z-20">
      <div className="p-6 flex items-center gap-3 border-b border-white/40">
        <div className="bg-dark text-white p-2 rounded-xl shadow-lg shadow-black/20">
          <ShieldCheck size={28} />
        </div>
        <div>
          <h1 className="text-xl font-heading font-black tracking-tight leading-tight">GEN Z</h1>
          <h2 className="text-[10px] font-bold tracking-[0.2em] text-secondary">GADGETS</h2>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                isActive 
                  ? 'bg-dark text-white shadow-lg shadow-black/10 translate-x-1' 
                  : 'text-secondary hover:bg-white/50 hover:text-dark hover:translate-x-1'
              }`
            }
          >
            <item.icon size={20} className="shrink-0" />
            <span className="truncate">{item.name}</span>
          </NavLink>
        ))}
      </div>
      
      <div className="p-4 border-t border-white/40">
        <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                isActive 
                  ? 'bg-dark text-white shadow-lg shadow-black/10' 
                  : 'text-secondary hover:bg-white/50 hover:text-dark'
              }`
            }
          >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
}
