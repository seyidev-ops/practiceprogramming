# Milestone 8 · Payments and Deployment

**Module 4 · Week 18** · ⏱️ 6–10 hours · Uses: [Payment gateway](/course/module-4/week-18-payment-gateway.md), [Deployment](/course/module-4/week-18-deployment.md)

## 🎯 Goal

Finish the ordering flow with **real (test-mode) payments** through Stripe Checkout, show the result on a page built with **Material UI**, then **deploy** FoodieHub so anyone can use it.

## 👀 What it should look like

1. In the order modal, "Proceed to pay $26" → the browser goes to **Stripe's checkout page** (or straight to the result page in demo mode).
2. Pay with test card `4242 4242 4242 4242` → back on FoodieHub at `/payment/result?...`:

![Payment success page](/media/screenshots/capstone-react-payment-success.png)

3. In Compass the order's `status` changed from `pending` to `paid`.
4. Your app is live at a URL like `https://foodiehub-yourname.onrender.com` and works on your phone.

🎥 **Demo:** [The last 10 seconds of the demo show the payment flow (demo mode)](/media/videos/capstone-final-demo.mp4)

## 🪜 Steps

### Part A — Payments

**A1. Stripe test key** — create a Stripe account, stay in **Test mode**, copy the `sk_test_…` secret key into the **backend** `.env` as `STRIPE_SECRET_KEY`. (Skip this to use **demo mode**.)

**A2. Backend** — `npm install stripe`. Add `src/controllers/paymentController.js` and `src/routes/paymentRoutes.js`:

- `POST /api/payments/checkout { orderId }` → load the order from MongoDB → create a Checkout Session with the order's items (prices in **cents**) → return `{ url }`. Demo mode returns a URL to your own result page.
- `POST /api/payments/verify { orderId, sessionId }` → retrieve the session from Stripe → set `status` to `paid` or `failed` → return the order.

✅ **Check (Postman):** create an order, then `POST /api/payments/checkout` with its `_id` → you get a `url`. Open it in the browser — it's Stripe's page.

**A3. Front end** — in `OrderModal` after `POST /api/orders`, call `/payments/checkout` and do `window.location.href = url`.

**A4. Result page with MUI** — `npm install @mui/material @emotion/react @emotion/styled`. Route `/payment/result` → `PaymentResult.jsx` reads `orderId`, `session_id`, `cancelled`, `demo` from the query string, calls `/payments/verify`, and shows a MUI `Card` with `Typography`, `Alert`, `CircularProgress` and a `Button` back home.

✅ **Check:** a full order with the test card ends on "Payment successful! 🎉"; pressing "back" on Stripe's page shows the "cancelled" message.

### Part B — Deployment

**B1. Prepare** — go through the [pre-deploy checklist](/course/module-4/week-18-deployment.md#2-before-you-deploy-a-checklist). In Atlas, allow `0.0.0.0/0`. Seed the Atlas database once (`npm run seed` with the Atlas `MONGO_URI`).

**B2. Deploy** — easiest: **one Render Web Service** that builds the React app and lets Express serve it ([Option A](/course/module-4/week-18-deployment.md#3-option-a--one-service-on-render-simplest-for-foodiehub)). Or front end on Vercel + API on Render ([Option B](/course/module-4/week-18-deployment.md#4-option-b--front-end-on-vercelnetlify--api-on-render)).

**B3. Environment variables on the host** — `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your live URL), `STRIPE_SECRET_KEY` (optional), `NODE_VERSION=22`.

**B4. Test the live site** on a laptop **and** a phone: search, filter, sign up, order, pay, refresh a deep link.

**B5. (Optional) Custom domain** — add it in the host's settings and set the DNS records at your registrar.

**B6. README** — screenshots, the **live link**, features, tech stack, how to run locally, and what you learned. This README is what recruiters read first.

## 🧯 Common problems

| Problem | Fix |
|---|---|
| Stripe: "Invalid API Key" | The key must be the **secret** `sk_test_…` (not the publishable `pk_…`), with no spaces/quotes. Restart the server after editing `.env`. |
| After paying you land on `localhost` | `CLIENT_URL` on the host still says localhost. |
| Live site: "Could not load meal types" | API URL/proxy problem: in Option B set `VITE_API_URL` and **rebuild**; check CORS `CLIENT_URL`. |
| Render deploy fails at `npm install` | Wrong **root directory** or build command; read the build log from the top. |
| First load is very slow | Free hosting sleeps when idle — it wakes up in under a minute. |

## ☑️ Done when…

- [ ] Paying with the Stripe test card (or demo mode) marks the order `paid` in MongoDB
- [ ] The secret key exists only in server environment variables
- [ ] The result page uses MUI components
- [ ] FoodieHub is live; every feature works on the live URL and on a phone
- [ ] README has the live link and screenshots

## 💾 Commit

```bash
git add . && git commit -m "Milestone 8: Stripe payments, MUI result page, deployment" && git push
```

🎉 **Congratulations — you've built and shipped a full stack web application!** Now go to the [final evaluation](/evaluation/README.md) and [career guide](/career/README.md).

## 🔑 Reference solution

Payments: [`paymentController.js`](/capstone/solutions/backend/src/controllers/paymentController.js), [`OrderModal.jsx`](/capstone/solutions/frontend-react/src/components/OrderModal.jsx), [`PaymentResult.jsx`](/capstone/solutions/frontend-react/src/pages/PaymentResult.jsx). Serving React from Express: [`app.js`](/capstone/solutions/backend/src/app.js).
