import { useState, useEffect } from 'react';
import { DataTable } from '../components/ui/DataTable';
import { Modal } from '../components/ui/Modal';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import { RepairTicketForm } from '../components/forms/RepairTicketForm';
import { Toast } from '../components/ui/Toast';
import api from '../utils/api';

const statusColors = {
  'Pending': 'bg-slate-100 text-slate-700 border border-slate-200',
  'In Progress': 'bg-blue-100 text-blue-700 border border-blue-200',
  'Waiting for Parts': 'bg-orange-100 text-orange-700 border border-orange-200',
  'Completed': 'bg-emerald-100 text-emerald-700 border border-emerald-200',
  'Delivered': 'bg-purple-100 text-purple-700 border border-purple-200'
};

const repairStatuses = ['Pending', 'In Progress', 'Waiting for Parts', 'Completed', 'Delivered'];

const columns = [
  { header: 'Ticket ID', key: 'repairId', render: (val) => <span className="font-heading font-bold text-dark">{val}</span> },
  { 
    header: 'Customer Details', key: 'customerName',
    render: (val, row) => (
      <div>
        <p className="font-bold text-dark">{val}</p>
        <p className="text-secondary text-xs">{row.phoneNumber}</p>
      </div>
    )
  },
  { 
    header: 'Device & Issue', key: 'deviceModel',
    render: (val, row) => (
      <div>
        <p className="font-semibold text-dark">{row.deviceBrand} {val}</p>
        <p className="text-secondary text-xs">{row.issueDescription}</p>
      </div>
    )
  },
  { 
    header: 'Status', key: 'status',
    render: (val, row) => (
      <select 
        value={val} 
        onChange={(e) => row.onStatusChange(e.target.value)}
        className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider focus:outline-none cursor-pointer ${statusColors[val]}`}
      >
        {repairStatuses.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
    )
  },
  { header: 'Est. Cost', key: 'estimatedCost', render: (val) => <span className="font-semibold text-dark">${Number(val || 0).toFixed(2)}</span> },
];

export default function Repairs() {
  const [repairs, setRepairs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  
  const [editingRepair, setEditingRepair] = useState(null);
  const [deletingRepair, setDeletingRepair] = useState(null);
  
  const [toast, setToast] = useState(null);

  const fetchRepairs = async () => {
    try {
      setLoading(true);
      const res = await api.get('repairs');
      const enhancedData = res.data.map(item => ({
        ...item,
        onStatusChange: (newStatus) => updateRepairStatus(item._id, newStatus)
      }));
      setRepairs(enhancedData);
    } catch (err) {
      setToast({ message: 'Error loading repairs', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepairs();
  }, []);

  const updateRepairStatus = async (id, newStatus) => {
    try {
      await api.put(`repairs/${id}`, { status: newStatus });
      setRepairs(prev => prev.map(r => r._id === id ? { ...r, status: newStatus } : r));
      setToast({ message: `Status updated to ${newStatus}`, type: 'success' });
    } catch (err) {
      setToast({ message: 'Status update failed', type: 'error' });
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingRepair) {
        const res = await api.put(`repairs/${editingRepair._id}`, formData);
        const updatedEntry = {
          ...res.data,
          onStatusChange: (ns) => updateRepairStatus(res.data._id, ns)
        };
        setRepairs(prev => prev.map(r => r._id === editingRepair._id ? updatedEntry : r));
        setToast({ message: 'Repair ticket updated!', type: 'success' });
      } else {
        const repairId = `REP-${Date.now().toString().slice(-4)}`;
        const res = await api.post('repairs', { ...formData, repairId });
        const newEntry = {
          ...res.data,
          onStatusChange: (ns) => updateRepairStatus(res.data._id, ns)
        };
        setRepairs([newEntry, ...repairs]);
        setToast({ message: 'Repair ticket created!', type: 'success' });
      }
      setIsModalOpen(false);
      setEditingRepair(null);
    } catch (err) {
      setToast({ message: 'Operation failed', type: 'error' });
    }
  };

  const handleEdit = (row) => {
    setEditingRepair(row);
    setIsModalOpen(true);
  };

  const handleDeleteTrigger = (row) => {
    setDeletingRepair(row);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingRepair) return;
    try {
      await api.delete(`repairs/${deletingRepair._id}`);
      setRepairs(repairs.filter(r => r._id !== deletingRepair._id));
      setToast({ message: 'Repair ticket deleted', type: 'success' });
    } catch (err) {
      setToast({ message: 'Delete failed', type: 'error' });
    }
  };

  return (
    <div className="h-full">
      <DataTable 
        title="Repair Management"
        columns={columns}
        data={repairs}
        searchPlaceholder="Search repairs..."
        onAddTrigger={() => { setEditingRepair(null); setIsModalOpen(true); }}
        onEdit={handleEdit}
        onDelete={handleDeleteTrigger}
      />
      
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingRepair(null); }} 
        title={editingRepair ? "Update Repair Ticket" : "Create Repair Ticket"}
      >
        <RepairTicketForm 
          onSubmit={handleFormSubmit} 
          onCancel={() => { setIsModalOpen(false); setEditingRepair(null); }} 
          initialData={editingRepair}
        />
      </Modal>

      <ConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Repair Ticket?"
        message={`Are you sure you want to delete the ticket for ${deletingRepair?.deviceModel}?`}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
