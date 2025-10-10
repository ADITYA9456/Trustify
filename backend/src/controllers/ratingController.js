const ratingService = require('../services/ratingService');

class RatingController {
  async createRating(req, res, next) {
    try {
      const { store_id, rating, comment } = req.body;
      const { rating: newRating, created } = await ratingService.createOrUpdateRating(
        req.user.id,
        store_id,
        rating,
        comment
      );

      res.status(created ? 201 : 200).json({
        success: true,
        message: created ? 'Rating created successfully' : 'Rating updated successfully',
        data: newRating,
      });
    } catch (error) {
      if (error.message === 'Store not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  async updateRating(req, res, next) {
    try {
      const { rating, comment } = req.body;
      const updatedRating = await ratingService.updateRating(
        req.params.id,
        req.user.id,
        rating,
        comment
      );

      res.status(200).json({
        success: true,
        message: 'Rating updated successfully',
        data: updatedRating,
      });
    } catch (error) {
      if (error.message === 'Rating not found') {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }
      if (error.message === 'You can only update your own ratings') {
        return res.status(403).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  }

  async getUserRatings(req, res, next) {
    try {
      const ratings = await ratingService.getUserRatings(req.user.id);

      res.status(200).json({
        success: true,
        data: ratings,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new RatingController();
