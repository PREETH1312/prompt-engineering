import { useState, useEffect } from 'react';
import { DataTable } from '../components/ui/DataTable';
import { Modal } from '../components/ui/Modal';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import { MobileForm } from '../components/forms/MobileForm';
import { Toast } from '../components/ui/Toast';
import api from '../utils/api';

const conditionColors = {
  'Excellent': 'bg-emerald-100 text-emerald-700',
  'Good': 'bg-blue-100 text-blue-700',
  'Fair': 'bg-orange-100 text-orange-700'
};

const columns = [
  { 
    header: 'Device', 
    key: 'model',
    render: (val, row) => (
      <div>
        <p className="font-bold text-dark">{row.brand} {val}</p>
        <p className="text-secondary text-xs">{row.storageCapacity} • {row.color}</p>
      </div>
    )
  },
  { 
    header: 'Condition', 
    key: 'condition',
    render: (val) => (
      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${conditionColors[val]}`}>
        {val}
      </span>
    )
  },
  { 
    header: 'Pricing Data', 
    key: 'sellingPrice',
    render: (val, row) => (
      <div>
        <p className="font-semibold text-dark">Sell: ${Number(val).toFixed(2)}</p>
        <p className="text-secondary text-xs">Buy: ${Number(row.buyingPrice).toFixed(2)}</p>
      </div>
    )
  },
  {
    header: 'Est. Profit',
    key: 'profit',
    render: (_, row) => (
      <span className="font-bold text-emerald-600">
        +${(Number(row.sellingPrice) - Number(row.buyingPrice)).toFixed(2)}
      </span>
    )
  }
];

export default function Mobiles() {
  const [mobiles, setMobiles] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  
  const [toast, setToast] = useState(null);

  const fetchMobiles = async () => {
    try {
      setLoading(true);
      const res = await api.get('mobiles');
      setMobiles(res.data);
    } catch (err) {
      setToast({ message: 'Error loading inventory', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMobiles();
  }, []);

  const handleFormSubmit = async (formData) => {
    try {
      if (editingItem) {
        const res = await api.put(`mobiles/${editingItem._id}`, formData);
        setMobiles(mobiles.map(m => m._id === editingItem._id ? res.data : m));
        setToast({ message: 'Mobile record updated!', type: 'success' });
      } else {
        const res = await api.post('mobiles', formData);
        setMobiles([res.data, ...mobiles]);
        setToast({ message: 'Mobile record saved!', type: 'success' });
      }
      setIsModalOpen(false);
      setEditingItem(null);
    } catch (err) {
      setToast({ message: 'Operation failed', type: 'error' });
    }
  };

  const handleEdit = (row) => {
    setEditingItem(row);
    setIsModalOpen(true);
  };

  const handleDeleteTrigger = (row) => {
    setDeletingItem(row);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingItem) return;
    try {
      await api.delete(`mobiles/${deletingItem._id}`);
      setMobiles(mobiles.filter(m => m._id !== deletingItem._id));
      setToast({ message: 'Mobile record removed', type: 'success' });
    } catch (err) {
      setToast({ message: 'Delete failed', type: 'error' });
    }
  };

  return (
    <div className="h-full">
      <DataTable 
        title="Second Hand Mobiles"
        columns={columns}
        data={mobiles}
        searchPlaceholder="Search mobiles..."
        filterKey="condition"
        filterOptions={['Excellent', 'Good', 'Fair']}
        onAddTrigger={() => { setEditingItem(null); setIsModalOpen(true); }}
        onEdit={handleEdit}
        onDelete={handleDeleteTrigger}
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingItem(null); }} 
        title={editingItem ? "Update Mobile" : "Add Second Hand Mobile"}
      >
        <MobileForm 
          onSubmit={handleFormSubmit} 
          onCancel={() => { setIsModalOpen(false); setEditingItem(null); }} 
          initialData={editingItem}
        />
      </Modal>

      <ConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Mobile?"
        message={`Are you sure you want to remove ${deletingItem?.brand} ${deletingItem?.model}?`}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
