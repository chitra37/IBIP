// routes/orders.js
import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

// ✅ Place Order (Save to MongoDB)
router.post('/place', async (req, res) => {
  try {
    const { items, total, gst, grandTotal } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order must have at least one item.' });
    }

    const newOrder = new Order({ items, total, gst, grandTotal });
    await newOrder.save();

    res.status(201).json({ message: '✅ Order placed successfully!' });
  } catch (error) {
    console.error('❌ Order placement failed:', error);
    res.status(500).json({ message: 'Failed to place order. Please try again.' });
  }
});

// ✅ Get All Orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders.' });
  }
});

export default router;
