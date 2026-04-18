import { useState, useEffect } from 'react';
import { DataTable } from '../components/ui/DataTable';
import { Modal } from '../components/ui/Modal';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import { CustomerForm } from '../components/forms/CustomerForm';
import { Toast } from '../components/ui/Toast';
import api from '../utils/api';

const columns = [
  { header: 'ID', key: '_id', render: (val) => <span className="text-xs text-secondary truncate w-20 block">{val}</span> },
  { 
    header: 'Customer', 
    key: 'name',
    render: (val, row) => (
      <div>
        <p className="font-bold">{val}</p>
        <p className="text-secondary text-xs">{row.email || 'No email'}</p>
      </div>
    )
  },
  { header: 'Phone', key: 'phoneNumber' },
  { header: 'Primary Device', key: 'deviceModel' },
];

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  
  // Selection state
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [deletingCustomer, setDeletingCustomer] = useState(null);
  
  const [toast, setToast] = useState(null);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await api.get('customers');
      setCustomers(response.data);
    } catch (err) {
      setToast({ message: 'Error loading customers', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleFormSubmit = async (formData) => {
    try {
      if (editingCustomer) {
        // Use PUT for better compatibility
        const response = await api.put(`customers/${editingCustomer._id}`, formData);
        setCustomers(customers.map(c => c._id === editingCustomer._id ? response.data : c));
        setToast({ message: 'Changes applied successfully!', type: 'success' });
      } else {
        const response = await api.post('customers', formData);
        setCustomers([response.data, ...customers]);
        setToast({ message: 'Customer added successfully!', type: 'success' });
      }
      setIsModalOpen(false);
      setEditingCustomer(null);
    } catch (err) {
      setToast({ message: 'Action failed. Please try again.', type: 'error' });
    }
  };

  const handleDeleteTrigger = (row) => {
    setDeletingCustomer(row);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingCustomer) return;
    try {
      await api.delete(`customers/${deletingCustomer._id}`);
      setCustomers(customers.filter(c => c._id !== deletingCustomer._id));
      setToast({ message: 'Customer removed from system.', type: 'success' });
    } catch (err) {
      setToast({ message: 'Delete failed', type: 'error' });
    } finally {
      setDeletingCustomer(null);
    }
  };

  return (
    <div className="h-full">
      <DataTable 
        title="Customer Directory"
        columns={columns}
        data={customers}
        searchPlaceholder="Search customers..."
        onAddTrigger={() => { setEditingCustomer(null); setIsModalOpen(true); }}
        onEdit={(row) => { setEditingCustomer(row); setIsModalOpen(true); }}
        onDelete={handleDeleteTrigger}
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingCustomer(null); }} 
        title={editingCustomer ? "Update Customer Profile" : "Add New Customer"}
      >
        <CustomerForm 
          onSubmit={handleFormSubmit} 
          onCancel={() => { setIsModalOpen(false); setEditingCustomer(null); }} 
          initialData={editingCustomer}
        />
      </Modal>

      <ConfirmModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Customer?"
        message={`Are you sure you want to remove ${deletingCustomer?.name}?`}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
