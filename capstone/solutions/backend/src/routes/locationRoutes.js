const router = require('express').Router();
const { getLocations } = require('../controllers/lookupController');

router.get('/', getLocations);

module.exports = router;
