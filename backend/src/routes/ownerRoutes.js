const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const { authenticate, authorize } = require('../middlewares/auth');

/**
 * @swagger
 * /api/owner/stores:
 *   get:
 *     summary: Get stores owned by the current user
 *     tags: [Store Owner]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Owned stores retrieved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/stores', authenticate, authorize('store_owner'), storeController.getOwnedStores);

/**
 * @swagger
 * /api/owner/stores/{id}/ratings:
 *   get:
 *     summary: Get ratings for a specific store
 *     tags: [Store Owner]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Store ratings retrieved successfully
 */
router.get('/stores/:id/ratings', authenticate, authorize('store_owner'), storeController.getStoreRatings);

/**
 * @swagger
 * /api/owner/stores/{id}/average-rating:
 *   get:
 *     summary: Get average rating for a store
 *     tags: [Store Owner]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Average rating retrieved successfully
 *       404:
 *         description: Store not found
 */
router.get('/stores/:id/average-rating', authenticate, authorize('store_owner'), storeController.getAverageRating);

module.exports = router;
