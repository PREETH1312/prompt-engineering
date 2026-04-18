import { useState, useEffect } from 'react';

const conditionTags = ['Excellent', 'Good', 'Fair'];

export const MobileForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    storageCapacity: '',
    color: '',
    condition: 'Excellent',
    buyingPrice: '',
    sellingPrice: '',
    imei: '',
    warrantyAvailable: false,
    accessoriesIncluded: '',
    notes: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        brand: initialData.brand || '',
        model: initialData.model || '',
        storageCapacity: initialData.storageCapacity || '',
        color: initialData.color || '',
        condition: initialData.condition || 'Excellent',
        buyingPrice: initialData.buyingPrice || '',
        sellingPrice: initialData.sellingPrice || '',
        imei: initialData.imei || '',
        warrantyAvailable: initialData.warrantyAvailable || false,
        accessoriesIncluded: initialData.accessoriesIncluded || '',
        notes: initialData.notes || ''
      });
    } else {
      setFormData({
        brand: '',
        model: '',
        storageCapacity: '',
        color: '',
        condition: 'Excellent',
        buyingPrice: '',
        sellingPrice: '',
        imei: '',
        warrantyAvailable: false,
        accessoriesIncluded: '',
        notes: ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Brand</label>
          <input required type="text" name="brand" value={formData.brand} onChange={handleChange} 
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. Apple" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Model</label>
          <input required type="text" name="model" value={formData.model} onChange={handleChange} 
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. iPhone 13 Pro" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Storage Capacity</label>
          <input type="text" name="storageCapacity" value={formData.storageCapacity} onChange={handleChange} 
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. 128GB" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Color</label>
          <input type="text" name="color" value={formData.color} onChange={handleChange} 
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. Sierra Blue" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Condition</label>
          <select name="condition" value={formData.condition} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium shadow-inner">
            {conditionTags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">IMEI (Optional)</label>
          <input type="text" name="imei" value={formData.imei} onChange={handleChange} 
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="Scan or enter IMEI" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Buying Price ($)</label>
          <input required type="number" name="buyingPrice" value={formData.buyingPrice} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="0.00" min="0" step="0.01" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Selling Price ($)</label>
          <input required type="number" name="sellingPrice" value={formData.sellingPrice} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="0.00" min="0" step="0.01" />
        </div>
      </div>

      <div className="flex items-center gap-3 mb-2">
        <input type="checkbox" id="warranty" name="warrantyAvailable" checked={formData.warrantyAvailable} onChange={handleChange} 
          className="w-4 h-4 rounded border-white/60 bg-white/50 text-dark focus:ring-dark/20" />
        <label htmlFor="warranty" className="font-semibold text-dark cursor-pointer">Warranty Available</label>
      </div>

      <div className="flex flex-col gap-1.5 mb-4">
        <label className="font-semibold text-dark">Notes</label>
        <textarea name="notes" value={formData.notes} onChange={handleChange} rows="2"
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner resize-none" 
            placeholder="Device condition details..."></textarea>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/40">
        <button type="button" onClick={onCancel} className="px-5 py-2.5 text-sm font-semibold hover:bg-white/50 rounded-lg transition-colors">
          Cancel
        </button>
        <button type="submit" className="px-6 py-2.5 text-sm font-bold bg-dark text-white rounded-lg hover:bg-black shadow-lg hover:scale-[1.02] transition-transform active:scale-95">
          {initialData ? 'Update Mobile' : 'Add Mobile'}
        </button>
      </div>
    </form>
  );
};
