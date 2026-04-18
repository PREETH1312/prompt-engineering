import { useState, useEffect } from 'react';
import { DataTable } from '../components/ui/DataTable';
import { Modal } from '../components/ui/Modal';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import { AccessoryForm } from '../components/forms/AccessoryForm';
import { Toast } from '../components/ui/Toast';
import api from '../utils/api';

const columns = [
  { 
    header: 'Product Info', 
    key: 'productName',
    render: (val, row) => (
      <div>
        <p className="font-bold">{val}</p>
        <p className="text-secondary text-xs">SKU: {row.sku || 'N/A'} | Brand: {row.brandName || 'Generic'}</p>
      </div>
    )
  },
  { 
    header: 'Category', 
    key: 'categoryTag',
    render: (val) => (
      <span className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold">
        {val}
      </span>
    )
  },
  { 
    header: 'Stock', 
    key: 'quantity',
    render: (val) => (
       <span className={`font-semibold ${Number(val) < 10 ? 'text-red-500' : 'text-dark'}`}>
        {val} units
      </span>
    )
  },
  { 
    header: 'Price Info', 
    key: 'sellingPrice',
    render: (val, row) => (
      <div>
        <p className="font-semibold text-dark">${Number(val).toFixed(2)}</p>
        <p className="text-emerald-500 font-medium text-xs">
          +${(Number(row.sellingPrice) - Number(row.buyingPrice)).toFixed(2)} Profit
        </p>
      </div>
    )
  },
];

export default function Accessories() {
  const [accessories, setAccessories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  
  const [toast, setToast] = useState(null);

  const fetchAccessories = async () => {
    try {
      setLoading(true);
      const res = await api.get('accessories');
      setAccessories(res.data);
    } catch (err) {
      setToast({ message: 'Error loading inventory', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccessories();
  }, []);

  const handleFormSubmit = async (formData) => {
    try {
      if (editingItem) {
        const res = await api.put(`accessories/${editingItem._id}`, formData);
        setAccessories(accessories.map(a => a._id === editingItem._id ? res.data : a));
        setToast({ message: 'Product updated successfully!', type: 'success' });
      } else {
        const res = await api.post('accessories', formData);
        setAccessories([res.data, ...accessories]);
        setToast({ message: 'Product added successfully!', type: 'success' });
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
      await api.delete(`accessories/${deletingItem._id}`);
      setAccessories(accessories.filter(a => a._id !== deletingItem._id));
      setToast({ message: 'Item removed from inventory', type: 'success' });
    } catch (err) {
      setToast({ message: 'Delete failed', type: 'error' });
    }
  };

  return (
    <div className="h-full">
      <DataTable 
        title="Accessories Inventory"
        columns={columns}
        data={accessories}
        searchPlaceholder="Search inventory..."
        filterKey="categoryTag"
        filterOptions={['Charger', 'Cable', 'Earphones', 'Case', 'Screen protector', 'Power bank', 'Adapter', 'Other']}
        onAddTrigger={() => { setEditingItem(null); setIsModalOpen(true); }}
        onEdit={handleEdit}
        onDelete={handleDeleteTrigger}
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingItem(null); }} 
        title={editingItem ? "Update Accessory" : "Add New Accessory"}
      >
        <AccessoryForm 
          onSubmit={handleFormSubmit} 
          onCancel={() => { setIsModalOpen(false); setEditingItem(null); }} 
          initialData={editingItem}
        />
      </Modal>

      <ConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Item?"
        message={`Are you sure you want to remove ${deletingItem?.productName}?`}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
