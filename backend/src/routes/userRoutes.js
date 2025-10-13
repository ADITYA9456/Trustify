const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate } = require('../middlewares/auth');
const { validate } = require('../middlewares/validator');
const { updatePasswordValidation } = require('../utils/validations/authValidation');

router.get('/profile', authenticate, userController.getProfile);
router.put('/password', authenticate, updatePasswordValidation, validate, userController.updatePassword);

module.exports = router;
