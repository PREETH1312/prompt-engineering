import { useState, useEffect } from 'react';

export const CustomerForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    deviceModel: '',
    notes: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        phoneNumber: initialData.phoneNumber || '',
        email: initialData.email || '',
        deviceModel: initialData.deviceModel || '',
        notes: initialData.notes || ''
      });
    } else {
      setFormData({ name: '', phoneNumber: '', email: '', deviceModel: '', notes: '' });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Full Name</label>
          <input required type="text" name="name" value={formData.name} onChange={handleChange} 
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. John Doe" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Phone Number</label>
          <input required type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. +1 555 123 4567" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Email (Optional)</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="john@example.com" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Device Model</label>
          <input required type="text" name="deviceModel" value={formData.deviceModel} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. iPhone 13 Pro" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5 mb-4">
        <label className="font-semibold text-dark">Notes</label>
        <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3"
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner resize-none" 
            placeholder="Additional details..."></textarea>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/40">
        <button type="button" onClick={onCancel} className="px-5 py-2.5 text-sm font-semibold hover:bg-white/50 rounded-lg transition-colors">
          Cancel
        </button>
        <button type="submit" className="px-6 py-2.5 text-sm font-bold bg-dark text-white rounded-lg hover:bg-black shadow-lg hover:scale-[1.02] transition-transform active:scale-95">
          {initialData ? 'Update Customer' : 'Add Customer'}
        </button>
      </div>
    </form>
  );
};
