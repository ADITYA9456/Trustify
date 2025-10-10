const { body, param } = require('express-validator');

const createRatingValidation = [
  body('store_id').isInt().withMessage('Store ID must be an integer'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be an integer between 1 and 5'),
  body('comment').optional().trim(),
];

const updateRatingValidation = [
  param('id').isInt().withMessage('Invalid rating ID'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be an integer between 1 and 5'),
  body('comment').optional().trim(),
];

module.exports = {
  createRatingValidation,
  updateRatingValidation,
};
