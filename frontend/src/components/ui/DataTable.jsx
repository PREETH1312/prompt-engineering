import { Search, Filter, MoreVertical, Plus, Edit2, Trash2, ChevronDown } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { useState, useMemo } from 'react';

export const DataTable = ({ 
  title, 
  columns, 
  data = [], 
  onAddTrigger,
  onEdit,
  onDelete,
  filterKey = null,
  filterOptions = [],
  searchPlaceholder = "Search..."
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  // Search & Filter logic
  const filteredData = useMemo(() => {
    let result = data;

    // Apply Category Filter
    if (filterKey && selectedFilter !== 'All') {
      result = result.filter(item => item[filterKey] === selectedFilter);
    }

    // Apply Search
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(item => {
        return Object.entries(item).some(([key, val]) => {
          if (key.startsWith('_') || key === 'id' || typeof val === 'function') return false;
          // Updated to "startsWith" logic per user request
          return String(val).toLowerCase().startsWith(lowerSearch);
        });
      });
    }

    return result;
  }, [data, searchTerm, selectedFilter, filterKey]);

  return (
    <GlassCard className="flex flex-col h-full min-h-[500px]">
      {/* Table Header / Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-xl font-heading font-bold text-dark">{title}</h2>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Category Filter */}
          {filterOptions.length > 0 && (
            <div className="relative min-w-[140px]">
              <select 
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="w-full appearance-none bg-white/60 border border-white/80 rounded-lg px-4 py-2 pr-10 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-dark/10 transition-all cursor-pointer shadow-sm"
              >
                <option value="All">All Categories</option>
                {filterOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <ChevronDown size={16} className="text-secondary" />
              </div>
            </div>
          )}

          <div className="relative flex-1 md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-secondary" />
            </div>
            <input 
              type="text" 
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/50 border border-white/60 text-sm rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary"
            />
          </div>
          
          <button 
            onClick={onAddTrigger}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-dark hover:bg-black text-white shadow-md rounded-lg text-sm font-semibold transition-transform active:scale-95 whitespace-nowrap ml-2"
          >
            <Plus size={16} />
            <span>Add New</span>
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto flex-1 border border-white/40 rounded-xl bg-white/20">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/50 bg-white/40 text-secondary text-sm">
              {columns.map((col, index) => (
                <th key={index} className="px-6 py-4 font-semibold whitespace-nowrap">
                  {col.header}
                </th>
              ))}
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((row, rowIndex) => (
                <tr 
                  key={row._id || row.id || row.sku || rowIndex} 
                  className="border-b border-white/30 hover:bg-white/40 transition-colors text-sm font-medium text-dark group"
                >
                  {columns.map((col, colIndex) => (
                    <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                  <td className="px-6 py-4 text-right relative">
                    <div className="flex justify-end gap-2 opacity-20 group-hover:opacity-100 transition-opacity">
                      {onEdit && (
                        <button 
                          onClick={() => onEdit(row)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                      )}
                      {onDelete && (
                        <button 
                          onClick={() => onDelete(row)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-secondary font-medium">
                  {searchTerm || selectedFilter !== 'All' ? `No matching results` : "No data found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      <div className="flex items-center justify-between mt-6 text-sm font-medium text-secondary px-2">
        <p>Showing {filteredData.length} entries</p>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 bg-white/50 rounded-md hover:bg-white transition-colors disabled:opacity-50" disabled>Prev</button>
          <button className="px-3 py-1 bg-dark text-white rounded-md">1</button>
          <button className="px-3 py-1 bg-white/50 rounded-md hover:bg-white transition-colors">Next</button>
        </div>
      </div>
    </GlassCard>
  );
};
