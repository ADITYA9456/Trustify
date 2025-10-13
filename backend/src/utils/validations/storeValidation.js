const { body, param } = require('express-validator');

const createStoreValidation = [
  body('name').trim().notEmpty().withMessage('Store name is required'),
  body('email').trim().isEmail().withMessage('Must be a valid email address').normalizeEmail(),
  body('address')
    .trim()
    .notEmpty()
    .withMessage('Address is required')
    .isLength({ max: 400 })
    .withMessage('Address must not exceed 400 characters'),
  body('logo_url')
    .optional({ checkFalsy: true })
    .trim()
    .isURL()
    .withMessage('Must be a valid URL'),
  body('owner_id')
    .optional({ checkFalsy: true })
    .isInt()
    .withMessage('Owner ID must be an integer'),
];

const updateStoreValidation = [
  param('id').isInt().withMessage('Invalid store ID'),
  body('name').optional().trim().notEmpty().withMessage('Store name cannot be empty'),
  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Must be a valid email address')
    .normalizeEmail(),
  body('address')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Address cannot be empty')
    .isLength({ max: 400 })
    .withMessage('Address must not exceed 400 characters'),
  body('logo_url')
    .optional({ checkFalsy: true })
    .trim()
    .isURL()
    .withMessage('Must be a valid URL'),
];

const deleteStoreValidation = [param('id').isInt().withMessage('Invalid store ID')];

module.exports = {
  createStoreValidation,
  updateStoreValidation,
  deleteStoreValidation,
};
