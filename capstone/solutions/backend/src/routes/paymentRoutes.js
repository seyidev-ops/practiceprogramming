const router = require('express').Router();
const { createCheckout, verifyPayment } = require('../controllers/paymentController');

router.post('/checkout', createCheckout);
router.post('/verify', verifyPayment);

module.exports = router;
