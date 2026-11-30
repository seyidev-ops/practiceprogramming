const { Schema, model } = require('mongoose');

const orderSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User' },           // optional: guest orders allowed
  restaurant_id: { type: Number, required: true },
  restaurant_name: String,
  items: [{ item_id: Number, name: String, price: Number, quantity: { type: Number, min: 1 } }],
  total: { type: Number, required: true, min: 1 },
  customer: {
    name: { type: String, required: true },
    phone: { type: String, required: true, match: /^[0-9]{10,13}$/ },
    address: { type: String, required: true },
  },
  status: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  payment: { provider: String, reference: String },
}, { timestamps: true });

module.exports = model('Order', orderSchema);
