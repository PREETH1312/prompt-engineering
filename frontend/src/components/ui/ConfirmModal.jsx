import { Modal } from './Modal';
import { AlertTriangle } from 'lucide-react';

export const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="flex flex-col items-center gap-4 text-center py-4">
        <div className="p-4 bg-orange-100 rounded-full text-orange-600">
          <AlertTriangle size={36} />
        </div>
        <div>
          <p className="text-dark font-medium mb-1">{message}</p>
          <p className="text-secondary text-sm">This action cannot be undone.</p>
        </div>
        <div className="flex gap-3 w-full mt-6">
          <button 
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-secondary font-bold rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => { onConfirm(); onClose(); }}
            className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-500/20 active:scale-95 transition-all"
          >
            Delete
          </button>
        </div>
      </div>
    </Modal>
  );
};
