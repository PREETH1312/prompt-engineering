import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/ui/GlassCard';
import api from '../utils/api';
import { 
  DollarSign, 
  Users, 
  Wrench, 
  Package, 
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const revenueData = [
  { name: 'Mon', total: 1200 },
  { name: 'Tue', total: 2100 },
  { name: 'Wed', total: 1800 },
  { name: 'Thu', total: 2400 },
  { name: 'Fri', total: 3200 },
  { name: 'Sat', total: 4500 },
  { name: 'Sun', total: 3800 },
];

const StatCard = ({ title, value, icon: Icon, trend, colorClass, onClick }) => (
  <button onClick={onClick} className="text-left w-full transition-transform active:scale-95 group">
    <GlassCard className="flex flex-col gap-4 group-hover:border-white/80 group-hover:bg-white/80 transition-all cursor-pointer">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-secondary font-semibold text-sm mb-1">{title}</p>
          <h3 className="text-3xl font-heading font-bold text-dark">{value}</h3>
        </div>
        <div className={`p-3 rounded-2xl ${colorClass}`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm font-medium">
        <TrendingUp size={16} className="text-green-500" />
        <span className="text-green-500">{trend}</span>
        <span className="text-secondary/60">vs last week</span>
      </div>
    </GlassCard>
  </button>
);

export default function DashboardHome() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    customers: 0,
    repairs: 0,
    accessories: 0,
    revenue: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [cust, rep, acc] = await Promise.all([
          api.get('/customers'),
          api.get('/repairs'),
          api.get('/accessories')
        ]);
        
        // Simple calculation for demo
        const totalRevenue = rep.data.reduce((total, r) => total + (r.estimatedCost || 0), 0);
        
        setStats({
          customers: cust.data.length,
          repairs: rep.data.length,
          accessories: acc.data.length,
          revenue: totalRevenue
        });
      } catch (err) {
        console.error("Failed to fetch stats", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value={`$${stats.revenue.toLocaleString()}`} 
          icon={DollarSign} 
          trend="+8.4%" 
          colorClass="bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-emerald-500/30 shadow-lg" 
          onClick={() => navigate('/analytics')}
        />
        <StatCard 
          title="Active Repairs" 
          value={stats.repairs} 
          icon={Wrench} 
          trend="+2.1%" 
          colorClass="bg-gradient-to-br from-blue-400 to-blue-600 shadow-blue-500/30 shadow-lg" 
          onClick={() => navigate('/repairs')}
        />
        <StatCard 
          title="Customers" 
          value={stats.customers} 
          icon={Users} 
          trend="+12.5%" 
          colorClass="bg-gradient-to-br from-purple-400 to-purple-600 shadow-purple-500/30 shadow-lg" 
          onClick={() => navigate('/customers')}
        />
        <StatCard 
          title="Items in Stock" 
          value={stats.accessories} 
          icon={Package} 
          trend="-1.2%" 
          colorClass="bg-gradient-to-br from-orange-400 to-orange-600 shadow-orange-500/30 shadow-lg" 
          onClick={() => navigate('/accessories')}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <GlassCard className="xl:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-heading font-bold">Revenue Overview</h3>
          </div>
          <div className="h-72 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f172a" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(val) => `$${val}`} />
                <Tooltip />
                <Area type="monotone" dataKey="total" stroke="#0f172a" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-heading font-bold">Inventory Summary</h3>
          </div>
          <div className="flex flex-col gap-6 mt-4">
             <div className="flex items-center justify-between">
                <span className="text-secondary font-medium text-sm">Total Value</span>
                <span className="text-dark font-bold">$12,450</span>
             </div>
             <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-dark h-full w-[65%]"></div>
             </div>
             <p className="text-xs text-secondary italic">Stock utilization is at 65% capacity based on SKU types.</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
