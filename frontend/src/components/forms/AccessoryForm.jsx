import { useState, useEffect } from 'react';

const categoryTags = [
  'Charger', 'Cable', 'Earphones', 'Case', 'Screen protector', 'Power bank', 'Adapter', 'Other'
];

export const AccessoryForm = ({ onSubmit, onCancel, initialData = null }) => {
  const [formData, setFormData] = useState({
    productName: '',
    categoryTag: 'Charger',
    buyingPrice: '',
    sellingPrice: '',
    quantity: '',
    brandName: '',
    compatibleModels: '',
    sku: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        productName: initialData.productName || '',
        categoryTag: initialData.categoryTag || 'Charger',
        buyingPrice: initialData.buyingPrice || '',
        sellingPrice: initialData.sellingPrice || '',
        quantity: initialData.quantity || '',
        brandName: initialData.brandName || '',
        compatibleModels: initialData.compatibleModels || '',
        sku: initialData.sku || ''
      });
    } else {
      setFormData({
        productName: '',
        categoryTag: 'Charger',
        buyingPrice: '',
        sellingPrice: '',
        quantity: '',
        brandName: '',
        compatibleModels: '',
        sku: ''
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
          <label className="font-semibold text-dark">Product Name</label>
          <input required type="text" name="productName" value={formData.productName} onChange={handleChange} 
            className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. 20W USB-C Charger" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Category</label>
          <select name="categoryTag" value={formData.categoryTag} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium shadow-inner">
            {categoryTags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
          </select>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Quantity</label>
          <input required type="number" name="quantity" value={formData.quantity} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="0" min="0" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Brand Name</label>
          <input type="text" name="brandName" value={formData.brandName} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. Apple Compatible" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-2">
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">SKU</label>
          <input type="text" name="sku" value={formData.sku} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. CHG-20W-WHT" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-semibold text-dark">Compatible Models</label>
          <input type="text" name="compatibleModels" value={formData.compatibleModels} onChange={handleChange} 
             className="w-full bg-white/50 border border-white/60 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-dark/20 focus:bg-white/80 transition-all font-medium placeholder-secondary/60 shadow-inner" 
            placeholder="e.g. iPhone 12, 13, 14" />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/40">
        <button type="button" onClick={onCancel} className="px-5 py-2.5 text-sm font-semibold hover:bg-white/50 rounded-lg transition-colors">
          Cancel
        </button>
        <button type="submit" className="px-6 py-2.5 text-sm font-bold bg-dark text-white rounded-lg hover:bg-black shadow-lg hover:scale-[1.02] transition-transform active:scale-95">
          {initialData ? 'Update Product' : 'Add Product'}
        </button>
      </div>
    </form>
  );
};
