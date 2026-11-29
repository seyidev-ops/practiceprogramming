const router = require('express').Router();
const { getCuisines } = require('../controllers/lookupController');

router.get('/', getCuisines);

module.exports = router;
