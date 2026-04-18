import { Search, Bell, Plus, Users, Headphones, Smartphone, Wrench, X, ChevronRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import api from '../utils/api';

export default function Topbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;
  
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const quickAddRef = useRef(null);
  
  // Search State
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef(null);

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (quickAddRef.current && !quickAddRef.current.contains(event.target)) {
        setIsQuickAddOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setResults(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Global Search logic
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length > 0) {
        try {
          setIsSearching(true);
          const res = await api.get(`search?q=${query}`);
          setResults(res.data);
        } catch (err) {
          console.error(err);
        } finally {
          setIsSearching(false);
        }
      } else {
        setResults(null);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  let pageTitle = "Dashboard";
  if (path.includes('customers')) pageTitle = "Customers";
  if (path.includes('accessories')) pageTitle = "Accessories Inventory";
  if (path.includes('mobiles')) pageTitle = "Second Hand Mobiles";
  if (path.includes('repairs')) pageTitle = "Repair Management";
  if (path.includes('analytics')) pageTitle = "Analytics";
  
  const quickAddItems = [
    { name: 'Customer', icon: Users, path: '/customers' },
    { name: 'Accessory', icon: Headphones, path: '/accessories' },
    { name: 'Mobile', icon: Smartphone, path: '/mobiles' },
    { name: 'Repair Ticket', icon: Wrench, path: '/repairs' },
  ];

  const hasResults = results && (
    results.customers.length > 0 || 
    results.accessories.length > 0 || 
    results.mobiles.length > 0 || 
    results.repairs.length > 0
  );

  return (
    <header className="h-20 glass-panel fixed top-4 right-4 left-[288px] z-30 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <h2 className="text-xl font-heading font-bold text-dark truncate mr-8">
          {pageTitle}
        </h2>
        
        <div className="relative w-full max-w-md hidden md:block" ref={searchRef}>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className={isSearching ? "text-dark animate-pulse" : "text-secondary/60"} />
          </div>
          <input 
            type="text" 
            placeholder="Global Search (e.g. Samsung, Case...)" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length > 0 && results && setResults(results)}
            className="w-full bg-white/50 border border-white/60 text-sm rounded-full pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner"
          />

          {/* Search Results Dropdown */}
          {results && (
            <div className="absolute top-full left-0 right-0 mt-3 glass-card border-white/60 shadow-2xl p-4 animate-in fade-in slide-in-from-top-2 duration-300 z-50 max-h-[450px] overflow-y-auto">
              {!hasResults ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="bg-slate-100 p-3 rounded-full text-secondary mb-3">
                    <Search size={24} />
                  </div>
                  <p className="text-dark font-bold">No results for "{query}"</p>
                  <p className="text-secondary text-xs mt-1">Try searching for a name, brand, or model.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {results.customers.length > 0 && (
                    <CategorySection title="Customers" items={results.customers} icon={Users} path="/customers" term={query} navigate={navigate} setResults={setResults} />
                  )}
                  {results.accessories.length > 0 && (
                    <CategorySection title="Accessories" items={results.accessories} icon={Headphones} path="/accessories" term={query} navigate={navigate} setResults={setResults} />
                  )}
                  {results.mobiles.length > 0 && (
                    <CategorySection title="Mobiles" items={results.mobiles} icon={Smartphone} path="/mobiles" term={query} navigate={navigate} setResults={setResults} />
                  )}
                  {results.repairs.length > 0 && (
                    <CategorySection title="Repairs" items={results.repairs} icon={Wrench} path="/repairs" term={query} navigate={navigate} setResults={setResults} />
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="h-10 w-10 flex items-center justify-center rounded-full bg-white/70 hover:bg-white text-dark shadow-sm transition-all relative">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        
        <div className="h-10 w-10 rounded-full bg-dark p-[2px] shadow-md cursor-pointer">
          <div className="w-full h-full rounded-full bg-white overflow-hidden border-2 border-white">
            <img 
              src="https://api.dicebear.com/7.x/notionists/svg?seed=Admin&backgroundColor=transparent" 
              alt="Profile" 
              className="w-full h-full object-cover bg-surface"
            />
          </div>
        </div>
        
        <div className="relative" ref={quickAddRef}>
          <button 
            onClick={() => setIsQuickAddOpen(!isQuickAddOpen)}
            className={`px-5 py-2.5 rounded-full flex items-center gap-2 font-semibold text-sm shadow-lg transition-all active:scale-95 ml-2 ${isQuickAddOpen ? 'bg-white text-dark shadow-black/5' : 'bg-dark text-white hover:bg-black shadow-black/20'}`}
          >
            {isQuickAddOpen ? <X size={18} /> : <Plus size={18} />}
            <span>Quick Add</span>
          </button>

          {isQuickAddOpen && (
            <div className="absolute right-0 mt-3 w-48 glass-card border-white/60 shadow-2xl p-2 animate-in slide-in-from-top-2 duration-200">
              <div className="flex flex-col gap-1">
                {quickAddItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => {
                      navigate(item.path);
                      setIsQuickAddOpen(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-secondary hover:text-dark hover:bg-white/60 transition-all group"
                  >
                    <item.icon size={16} className="group-hover:scale-110 transition-transform" />
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function CategorySection({ title, items, icon: Icon, path, navigate, setResults }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between border-b border-black/5 pb-1">
        <div className="flex items-center gap-2">
           <Icon size={14} className="text-secondary" />
           <span className="text-[10px] font-black uppercase tracking-widest text-secondary">{title}</span>
        </div>
        <button 
          onClick={() => { navigate(path); setResults(null); }}
          className="text-[10px] font-bold text-accent hover:underline flex items-center gap-1"
        >
          View all <ChevronRight size={10} />
        </button>
      </div>
      <div className="flex flex-col gap-1">
        {items.map((item, idx) => (
          <button 
            key={idx}
            onClick={() => { navigate(path); setResults(null); }}
            className="flex flex-col items-start px-2 py-1.5 hover:bg-white/60 rounded-lg transition-all text-left"
          >
            <span className="text-sm font-bold text-dark">{item.name || item.productName || item.model || item.customerName}</span>
            <span className="text-[10px] text-secondary truncate w-full">
              {item.brand || item.phoneNumber || item.categoryTag || item.deviceModel}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
