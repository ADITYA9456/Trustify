const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const { authenticate, authorize } = require('../middlewares/auth');

router.get('/stores', authenticate, authorize('store_owner'), storeController.getOwnedStores);
router.get('/stores/:id/ratings', authenticate, authorize('store_owner'), storeController.getStoreRatings);
router.get('/stores/:id/average-rating', authenticate, authorize('store_owner'), storeController.getAverageRating);

module.exports = router;
