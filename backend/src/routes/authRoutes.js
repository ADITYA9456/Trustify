const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validate } = require('../middlewares/validator');
const { signupValidation, loginValidation } = require('../utils/validations/authValidation');

router.post('/signup', signupValidation, validate, authController.signup);
router.post('/login', loginValidation, validate, authController.login);
router.post('/logout', authController.logout);

module.exports = router;
