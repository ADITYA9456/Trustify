const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const userController = require('../controllers/userController');
const storeController = require('../controllers/storeController');
const { authenticate, authorize } = require('../middlewares/auth');
const { validate } = require('../middlewares/validator');
const { createUserValidation, updateUserValidation, deleteUserValidation } = require('../utils/validations/userValidation');
const { createStoreValidation, updateStoreValidation, deleteStoreValidation } = require('../utils/validations/storeValidation');

router.get('/dashboard', authenticate, authorize('system_admin'), adminController.getDashboard);
router.get('/recent-activity', authenticate, authorize('system_admin'), adminController.getRecentActivity);
router.get('/users', authenticate, authorize('system_admin'), userController.getAllUsers);
router.post('/users', authenticate, authorize('system_admin'), createUserValidation, validate, userController.createUser);
router.get('/users/:id', authenticate, authorize('system_admin'), userController.getUserById);
router.put('/users/:id', authenticate, authorize('system_admin'), updateUserValidation, validate, userController.updateUser);
router.delete('/users/:id', authenticate, authorize('system_admin'), deleteUserValidation, validate, userController.deleteUser);
router.get('/stores', authenticate, authorize('system_admin'), storeController.getAllStores);
router.post('/stores', authenticate, authorize('system_admin'), createStoreValidation, validate, storeController.createStore);
router.put('/stores/:id', authenticate, authorize('system_admin'), updateStoreValidation, validate, storeController.updateStore);
router.delete('/stores/:id', authenticate, authorize('system_admin'), deleteStoreValidation, validate, storeController.deleteStore);

module.exports = router;
