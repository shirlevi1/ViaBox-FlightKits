import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Item from './models/Item.js';
import ordersRouter from './routes/Orders.js';
import demoCatalog from './data/demoCatalog.js';

const app = express();
const PORT = 5001;

// Middleware: Enable CORS for cross-origin requests
app.use(cors());

// Middleware: Parse incoming JSON requests
app.use(express.json());

const demoMode = process.env.DEMO_MODE === 'true';
const mongoUri = demoMode ? undefined : process.env.MONGODB_URI;
if (mongoUri) {
  mongoose.connect(mongoUri)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection failed:', err.message));
}

// GET route for retrieving all items from database
app.get('/items', async (req, res) => {
  res.set({
    'Cache-Control': 'no-store',
    'X-ViaBox-Demo': String(demoMode),
  });
  try {
    if (demoMode) return res.json(demoCatalog);
    if (!mongoUri) return res.json([]);
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    console.error('Error getting items:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

if (demoMode) {
  app.get('/items/:id', (req, res) => {
    const item = demoCatalog.find(product => product._id === req.params.id);
    if (!item) return res.status(404).json({ message: 'Demo product not found.' });
    res.json(item);
  });
}

// Use orders router for handling /orders endpoints
app.use('/orders', (req, res, next) => {
  if (demoMode) {
    return res.status(403).json({ message: 'Checkout is disabled in portfolio demo mode.' });
  }
  if (!mongoUri) {
    return res.status(503).json({ message: 'Order storage is unavailable.' });
  }
  next();
}, ordersRouter);

// Start server and listen on defined port
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
