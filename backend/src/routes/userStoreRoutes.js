const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const ratingController = require('../controllers/ratingController');
const { authenticate } = require('../middlewares/auth');
const { validate } = require('../middlewares/validator');
const { createRatingValidation, updateRatingValidation } = require('../utils/validations/ratingValidation');

router.get('/stores', authenticate, storeController.getAllStores);
router.post('/ratings', authenticate, createRatingValidation, validate, ratingController.createRating);
router.put('/ratings/:id', authenticate, updateRatingValidation, validate, ratingController.updateRating);
router.get('/ratings', authenticate, ratingController.getUserRatings);

module.exports = router;
