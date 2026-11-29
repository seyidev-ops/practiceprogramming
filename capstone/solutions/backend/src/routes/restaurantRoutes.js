const router = require('express').Router();
const c = require('../controllers/restaurantController');

// ORDER MATTERS: "/filter" must come before "/:id", otherwise Express would
// think the word "filter" is a restaurant id.
router.get('/', c.getRestaurants);
router.get('/filter', c.filterRestaurants);
router.get('/:id', c.getRestaurant);
router.get('/:id/menu', c.getMenu);

module.exports = router;
