const Order = require('../models/Order');

// Stripe is only used when a TEST secret key is set in .env.
// Without a key the app runs in "demo payment" mode so you can still finish the flow.
const stripe = process.env.STRIPE_SECRET_KEY ? require('stripe')(process.env.STRIPE_SECRET_KEY) : null;
const CLIENT_URL = () => process.env.CLIENT_URL || 'http://localhost:5173';

// POST /api/payments/checkout   body: { orderId }
// Returns a URL. The React app sends the browser to that URL to pay.
exports.createCheckout = async (req, res) => {
  const order = await Order.findById(req.body.orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (order.status === 'paid') return res.status(400).json({ message: 'Order is already paid' });

  if (!stripe) {
    return res.json({ demo: true, url: `${CLIENT_URL()}/payment/result?orderId=${order._id}&demo=1` });
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: order.items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: 'usd',
        unit_amount: Math.round(item.price * 100),        // Stripe counts in cents
        product_data: { name: `${item.name} (${order.restaurant_name})` },
      },
    })),
    success_url: `${CLIENT_URL()}/payment/result?orderId=${order._id}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${CLIENT_URL()}/payment/result?orderId=${order._id}&cancelled=1`,
    metadata: { orderId: String(order._id) },
  });
  order.payment = { provider: 'stripe', reference: session.id };
  await order.save();
  res.json({ demo: false, url: session.url });
};

// POST /api/payments/verify   body: { orderId, sessionId?, demo? }
// The payment result page calls this to find out if the payment worked.
exports.verifyPayment = async (req, res) => {
  const { orderId, sessionId, demo } = req.body;
  const order = await Order.findById(orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });

  if (stripe && sessionId) {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    order.status = session.payment_status === 'paid' ? 'paid' : 'failed';
  } else if (!stripe && demo) {
    order.status = 'paid';
    order.payment = { provider: 'demo', reference: `DEMO-${Date.now()}` };
  }
  await order.save();
  res.json(order);
};
