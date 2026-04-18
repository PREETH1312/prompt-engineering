import { X } from 'lucide-react';
import { GlassCard } from './GlassCard';

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/40 backdrop-blur-sm transition-all duration-300">
      <GlassCard className="w-full max-w-2xl relative animate-in fade-in zoom-in-95 p-0 overflow-hidden shadow-2xl border-white/60">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/40 bg-white/40">
          <h2 className="text-xl font-heading font-bold text-dark">{title}</h2>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/60 text-secondary transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {children}
        </div>
      </GlassCard>
    </div>
  );
};
