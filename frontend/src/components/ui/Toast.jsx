import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

export const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for fade out animation
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={`fixed bottom-8 right-8 z-[100] transition-all duration-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
      <div className={`glass-card flex items-center gap-3 px-6 py-4 shadow-2xl border-white/60 min-w-[300px] ${type === 'success' ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
        {type === 'success' ? (
          <CheckCircle size={20} className="text-emerald-500" />
        ) : (
          <XCircle size={20} className="text-red-500" />
        )}
        <p className="flex-1 font-bold text-dark text-sm">{message}</p>
        <button onClick={() => setIsVisible(false)} className="text-secondary hover:text-dark">
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
