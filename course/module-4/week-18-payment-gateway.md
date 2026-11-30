# Week 18 · Payment Gateway (and Material UI)

> 🧠 **A payment gateway is a trusted cashier you rent.** You never touch the customer's card details — that's risky and heavily regulated. Instead you send the customer to the gateway's secure page; the gateway takes the money and tells you "paid ✅" or "failed ❌".

🎬 **Watch:** [How to integrate Stripe Checkout with Node.js](https://www.youtube.com/watch?v=cheDHoEazPs)

## 1. Which gateway?

| Gateway | Popular in | Notes |
|---|---|---|
| **Stripe** | Global (US, UK, EU, many others) | Excellent docs and test mode — used in this class |
| **Paystack** / **Flutterwave** | Nigeria, Ghana, Kenya, South Africa and more of Africa | Very similar flow (initialize → redirect → verify) |
| **Razorpay** | India | Very similar flow |
| **PayPal** | Global | Buttons or redirect |

The *pattern* is the same everywhere, so once you've done one, the others are easy.

## 2. The secure payment flow

```text
 React (browser)                    Your Express server                 Stripe
 ───────────────                    ───────────────────                 ──────
 1. "Proceed to pay" ─POST /api/orders──► save order (status: pending)
                     ─POST /api/payments/checkout──►
                                    2. create a Checkout Session ──────► (uses your SECRET key)
                                       with the items & prices          ◄── session.url
 3. ◄──────────── { url } ───────────
    window.location = url  ──────────────────────────────────────────►  4. customer pays on Stripe's page
 5. ◄──────────────────── redirect to /payment/result?orderId=…&session_id=… ─────────────────
 6. ─POST /api/payments/verify──►   7. ask Stripe: is this session paid? ──► "paid"
                                       mark order "paid" in MongoDB
 8. ◄──────────── order (paid) ─────  show "Payment successful 🎉"
```

### Golden rules 🔐

1. The **secret key** lives **only on the server**, in `.env`. Never in React, never on GitHub.
2. The **server decides the price** from its own database — never trust a price sent by the browser.
3. Mark an order "paid" only after **verifying with the gateway** (step 7). In production also use **webhooks** (Stripe calls your server directly when a payment succeeds, even if the user closes the tab).

## 3. Get Stripe test keys (free)

1. Sign up at <https://dashboard.stripe.com/register>. You do **not** need to activate payments for test mode.
2. Make sure **Test mode** is on. Go to **Developers → API keys**.
3. Copy the **Secret key** (`sk_test_…`) into your backend `.env`:

```text
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxx
CLIENT_URL=http://localhost:5173
```

Test card: **4242 4242 4242 4242**, any future date, any CVC, any postcode. More test cards: <https://docs.stripe.com/testing>.

> 💡 **No Stripe account? No problem.** The FoodieHub backend has a **demo mode**: if `STRIPE_SECRET_KEY` is empty, it skips Stripe and marks orders paid with a "DEMO" reference, so you can still finish and test the whole flow.

## 4. Backend code (Express)

```bash
npm install stripe
```

```js
// controllers/paymentController.js (simplified — full version in the capstone solution)
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.createCheckout = async (req, res) => {
  const order = await Order.findById(req.body.orderId);                  // prices come from OUR database
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: order.items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: 'usd',
        unit_amount: Math.round(item.price * 100),                       // Stripe uses cents
        product_data: { name: item.name },
      },
    })),
    success_url: `${process.env.CLIENT_URL}/payment/result?orderId=${order._id}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.CLIENT_URL}/payment/result?orderId=${order._id}&cancelled=1`,
  });
  res.json({ url: session.url });
};

exports.verifyPayment = async (req, res) => {
  const session = await stripe.checkout.sessions.retrieve(req.body.sessionId);
  const order = await Order.findById(req.body.orderId);
  order.status = session.payment_status === 'paid' ? 'paid' : 'failed';
  await order.save();
  res.json(order);
};
```

## 5. Front-end code (React)

```jsx
// in OrderModal, after the delivery form is valid:
const order = await api('/orders', { method: 'POST', body: { restaurant_id, items, customer } });
const { url } = await api('/payments/checkout', { method: 'POST', body: { orderId: order._id } });
window.location.href = url;                                   // off to Stripe's secure page
```

```jsx
// pages/PaymentResult.jsx (route: /payment/result)
const [params] = useSearchParams();
useEffect(() => {
  api('/payments/verify', { method: 'POST', body: { orderId: params.get('orderId'), sessionId: params.get('session_id') } })
    .then(setOrder);
}, [params]);
```

## 6. Material UI (MUI) library

**MUI** is a React component library based on Google's Material Design. It's an alternative to Bootstrap: instead of CSS classes, you use ready-made **React components**.

```bash
npm install @mui/material @emotion/react @emotion/styled
```

```jsx
import { Card, CardContent, Typography, Button, Alert, CircularProgress } from '@mui/material';

<Card elevation={3}>
  <CardContent sx={{ textAlign: 'center' }}>              {/* sx = quick inline styling */}
    <Typography variant="h5">Payment successful!</Typography>
    <Alert severity="success">Your order is on its way 🛵</Alert>
    <Button variant="contained" color="error">Back to home</Button>
  </CardContent>
</Card>
```

FoodieHub's payment result page is built with MUI so you can compare it with the Bootstrap pages:

![Payment success page built with MUI](/media/screenshots/capstone-react-payment-success.png)

| | Bootstrap / react-bootstrap | MUI |
|---|---|---|
| Style | Classes (`btn btn-primary`) | Components (`<Button variant="contained">`) |
| Look | Bootstrap look | Material Design look |
| Works without React | Yes | No (React only) |
| Theming | CSS variables / Sass | `createTheme()` in JS |

🎬 **Watch:** [React & Material UI Tutorial | React JS & MUI Beginner Crash Course](https://www.youtube.com/watch?v=RnHJJNqwSoQ)

## ✅ Checklist

- [ ] I can draw the payment flow and explain why the secret key stays on the server
- [ ] I paid for a FoodieHub order with the Stripe test card (or used demo mode)
- [ ] I know how Paystack/Razorpay/PayPal follow the same pattern
- [ ] I built at least one screen with MUI components

Next: [Deployment →](/course/module-4/week-18-deployment.md)
