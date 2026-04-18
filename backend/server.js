require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const { Customer, Accessory, Mobile, Repair } = require('./models');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Global Logger
app.use((req, res, next) => {
  console.log(`>>> ${req.method} ${req.url}`);
  next();
});

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/gen-z-gadgets';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB error:', err));

// --- CUSTOMERS ---
app.get('/api/customers', async (req, res) => {
  try { res.json(await Customer.find().sort({ createdAt: -1 })); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/customers', async (req, res) => {
  try { res.status(201).json(await new Customer(req.body).save()); } catch (e) { res.status(400).json({ error: e.message }); }
});
app.put('/api/customers/:id', async (req, res) => {
  try {
    const { _id, __v, createdAt, updatedAt, ...updateData } = req.body;
    const updated = await Customer.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updated) return res.status(404).json({ error: 'Customer not found' });
    res.json(updated);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete('/api/customers/:id', async (req, res) => {
  try {
    const deleted = await Customer.findByIdAndDelete(req.params.id);
    res.json({ success: !!deleted });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// --- ACCESSORIES ---
app.get('/api/accessories', async (req, res) => {
  try { res.json(await Accessory.find().sort({ createdAt: -1 })); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/accessories', async (req, res) => {
  try { res.status(201).json(await new Accessory(req.body).save()); } catch (e) { res.status(400).json({ error: e.message }); }
});
app.put('/api/accessories/:id', async (req, res) => {
  try {
    const { _id, __v, createdAt, updatedAt, ...updateData } = req.body;
    const updated = await Accessory.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete('/api/accessories/:id', async (req, res) => {
  try { await Accessory.findByIdAndDelete(req.params.id); res.json({ success: true }); } catch (e) { res.status(500).json({ error: e.message }); }
});

// --- MOBILES ---
app.get('/api/mobiles', async (req, res) => {
  try { res.json(await Mobile.find().sort({ createdAt: -1 })); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/mobiles', async (req, res) => {
  try { res.status(201).json(await new Mobile(req.body).save()); } catch (e) { res.status(400).json({ error: e.message }); }
});
app.put('/api/mobiles/:id', async (req, res) => {
  try {
    const { _id, __v, createdAt, updatedAt, ...updateData } = req.body;
    const updated = await Mobile.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete('/api/mobiles/:id', async (req, res) => {
  try { await Mobile.findByIdAndDelete(req.params.id); res.json({ success: true }); } catch (e) { res.status(500).json({ error: e.message }); }
});

// --- REPAIRS ---
app.get('/api/repairs', async (req, res) => {
  try { res.json(await Repair.find().sort({ createdAt: -1 })); } catch (e) { res.status(500).json({ error: e.message }); }
});
app.post('/api/repairs', async (req, res) => {
  try { res.status(201).json(await new Repair(req.body).save()); } catch (e) { res.status(400).json({ error: e.message }); }
});
app.put('/api/repairs/:id', async (req, res) => {
  try {
    const { _id, __v, createdAt, updatedAt, ...updateData } = req.body;
    const updated = await Repair.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (e) { res.status(500).json({ error: e.message }); }
});
app.delete('/api/repairs/:id', async (req, res) => {
  try { await Repair.findByIdAndDelete(req.params.id); res.json({ success: true }); } catch (e) { res.status(500).json({ error: e.message }); }
});

// --- GLOBAL SEARCH ---
app.get('/api/search', async (req, res) => {
  const { q } = req.query;
  if (!q) return res.json({ customers: [], accessories: [], mobiles: [], repairs: [] });

  const regex = new RegExp(q, 'i'); // Switched back to includes for better UX

  try {
    // Check if q is a valid Mongoose ID to allow ID-based searching
    const isId = mongoose.Types.ObjectId.isValid(q);
    const idQuery = isId ? { _id: q } : null;

    const query = (field) => {
      const or = [{ [field]: regex }];
      if (isId) or.push({ _id: q });
      return { $or: or };
    };

    const [customers, accessories, mobiles, repairs] = await Promise.all([
      Customer.find(query('name')).limit(5),
      Accessory.find(query('productName')).limit(5),
      Mobile.find({ $or: [{ brand: regex }, { model: regex }, ...(isId ? [{ _id: q }] : [])] }).limit(5),
      Repair.find({ $or: [{ customerName: regex }, { deviceModel: regex }, ...(isId ? [{ _id: q }] : [])] }).limit(5)
    ]);

    res.json({ customers, accessories, mobiles, repairs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Final Stable Server on port ${PORT}`);
});
