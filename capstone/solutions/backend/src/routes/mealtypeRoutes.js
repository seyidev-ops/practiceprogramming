const router = require('express').Router();
const { getMealTypes, getMealType } = require('../controllers/lookupController');

router.get('/', getMealTypes);
router.get('/:id', getMealType);

module.exports = router;
