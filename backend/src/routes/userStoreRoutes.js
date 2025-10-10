const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const ratingController = require('../controllers/ratingController');
const { authenticate } = require('../middlewares/auth');
const { validate } = require('../middlewares/validator');
const { createRatingValidation, updateRatingValidation } = require('../utils/validations/ratingValidation');

/**
 * @swagger
 * /api/user/stores:
 *   get:
 *     summary: Browse stores with search, sort, and pagination
 *     tags: [User - Stores]
 *     security:
 *       - bearerAuth: []
 *     parameters:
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
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           default: createdAt
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [ASC, DESC]
 *           default: DESC
 *     responses:
 *       200:
 *         description: Stores retrieved successfully
 */
router.get('/stores', authenticate, storeController.getAllStores);

/**
 * @swagger
 * /api/user/ratings:
 *   post:
 *     summary: Rate a store (create or update)
 *     tags: [User - Ratings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - store_id
 *               - rating
 *             properties:
 *               store_id:
 *                 type: integer
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *               comment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Rating created successfully
 *       200:
 *         description: Rating updated successfully
 */
router.post('/ratings', authenticate, createRatingValidation, validate, ratingController.createRating);

/**
 * @swagger
 * /api/user/ratings/{id}:
 *   put:
 *     summary: Update a rating
 *     tags: [User - Ratings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rating
 *             properties:
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *               comment:
 *                 type: string
 *     responses:
 *       200:
 *         description: Rating updated successfully
 */
router.put('/ratings/:id', authenticate, updateRatingValidation, validate, ratingController.updateRating);

/**
 * @swagger
 * /api/user/ratings:
 *   get:
 *     summary: Get user's ratings
 *     tags: [User - Ratings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Ratings retrieved successfully
 */
router.get('/ratings', authenticate, ratingController.getUserRatings);

module.exports = router;
