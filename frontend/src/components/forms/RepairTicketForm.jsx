import { useState, useEffect } from 'react';

export const RepairTicketForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    deviceBrand: '',
    deviceModel: '',
    issueDescription: '',
    repairCategoryTag: 'Screen replacement',
    estimatedCost: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        customerName: initialData.customerName || '',
        phoneNumber: initialData.phoneNumber || '',
        deviceBrand: initialData.deviceBrand || '',
        deviceModel: initialData.deviceModel || '',
        issueDescription: initialData.issueDescription || '',
        repairCategoryTag: initialData.repairCategoryTag || 'Screen replacement',
        estimatedCost: initialData.estimatedCost || ''
      });
    } else {
      setFormData({
        customerName: '',
        phoneNumber: '',
        deviceBrand: '',
        deviceModel: '',
        issueDescription: '',
        repairCategoryTag: 'Screen replacement',
        estimatedCost: ''
      });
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
          <label className="font-semibold text-dark">Customer Name</label>
          <input required type="text" name="customerName" value={formData.customerName} onChange={handleChange} 
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. Jane Doe" />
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
          <label className="font-semibold text-dark">Device Brand</label>
          <input required type="text" name="deviceBrand" value={formData.deviceBrand} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. Apple" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Device Model</label>
          <input required type="text" name="deviceModel" value={formData.deviceModel} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. iPhone 14 Pro" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Repair Category</label>
          <select name="repairCategoryTag" value={formData.repairCategoryTag} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium shadow-inner">
            <option value="Screen replacement">Screen replacement</option>
            <option value="Battery replacement">Battery replacement</option>
            <option value="Charging port repair">Charging port repair</option>
            <option value="Software issue">Software issue</option>
            <option value="Water damage">Water damage</option>
            <option value="Camera repair">Camera repair</option>
            <option value="Speaker issue">Speaker issue</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Estimated Cost ($)</label>
          <input required type="number" name="estimatedCost" value={formData.estimatedCost} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="0.00" min="0" step="0.01" />
        </div>
      </div>

      <div className="flex flex-col gap-1.5 mb-4">
        <label className="font-semibold text-dark">Issue Description</label>
        <textarea required name="issueDescription" value={formData.issueDescription} onChange={handleChange} rows="3"
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner resize-none" 
            placeholder="Describe the issue..."></textarea>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/40">
        <button type="button" onClick={onCancel} className="px-5 py-2.5 text-sm font-semibold hover:bg-white/50 rounded-lg transition-colors">
          Cancel
        </button>
        <button type="submit" className="px-6 py-2.5 text-sm font-bold bg-dark text-white rounded-lg hover:bg-black shadow-lg hover:scale-[1.02] transition-transform active:scale-95">
          {initialData ? 'Update Ticket' : 'Create Ticket'}
        </button>
      </div>
    </form>
  );
};
