const router = require('express').Router();
const { createOrder, myOrders, getOrder } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

router.post('/', createOrder);
router.get('/mine', protect, myOrders);
router.get('/:id', getOrder);

module.exports = router;
