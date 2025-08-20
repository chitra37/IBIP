// models/Order.js
import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  items: [
    {
      _id: String,
      name: String,
      price: Number,
      quantity: Number,
      image: String
    }
  ],
  total: {
    type: Number,
    required: true
  },
  gst: {
    type: Number,
    required: true
  },
  grandTotal: {
    type: Number,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Order = mongoose.model('Order', orderSchema);
export default Order;
