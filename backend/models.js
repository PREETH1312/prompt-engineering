const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String },
  deviceModel: { type: String },
  notes: { type: String },
}, { timestamps: true });

const AccessorySchema = new mongoose.Schema({
  productName: { type: String, required: true },
  categoryTag: {
    type: String,
    default: 'Other'
  },
  buyingPrice: { type: Number, required: true },
  sellingPrice: { type: Number, required: true },
  quantity: { type: Number, default: 0 },
  brandName: { type: String },
  compatibleModels: [{ type: String }],
  imageUrl: { type: String },
  sku: { type: String }
}, { timestamps: true });

const MobileSchema = new mongoose.Schema({
  brand: { type: String, required: true },
  model: { type: String, required: true },
  storageCapacity: { type: String },
  color: { type: String },
  condition: { type: String, enum: ['Excellent', 'Good', 'Fair'], default: 'Good' },
  buyingPrice: { type: Number, required: true },
  sellingPrice: { type: Number, required: true },
  imei: { type: String },
  warrantyAvailable: { type: Boolean, default: false },
  accessoriesIncluded: [{ type: String }],
  imageUrl: { type: String },
  notes: { type: String }
}, { timestamps: true });

const RepairSchema = new mongoose.Schema({
  repairId: { type: String, unique: true, required: true },
  customerName: { type: String, required: true }, // Store name directly for simplicity
  phoneNumber: { type: String, required: true },  // Store phone directly
  deviceBrand: { type: String },
  deviceModel: { type: String },
  issueDescription: { type: String },
  repairCategoryTag: { type: String },
  estimatedCost: { type: Number, default: 0 },
  finalCost: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Waiting for Parts', 'Completed', 'Delivered'],
    default: 'Pending'
  },
  dateReceived: { type: Date, default: Date.now },
  expectedDeliveryDate: { type: Date },
  technicianNotes: { type: String }
}, { timestamps: true });

module.exports = {
  Customer: mongoose.model('Customer', CustomerSchema),
  Accessory: mongoose.model('Accessory', AccessorySchema),
  Mobile: mongoose.model('Mobile', MobileSchema),
  Repair: mongoose.model('Repair', RepairSchema)
};
