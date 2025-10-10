const { Rating, Store, User } = require('../models');
const redis = require('../config/redis');

class RatingService {
  async createOrUpdateRating(userId, storeId, ratingValue, comment) {
    const store = await Store.findByPk(storeId);

    if (!store) {
      throw new Error('Store not found');
    }

    const [rating, created] = await Rating.upsert(
      {
        user_id: userId,
        store_id: storeId,
        rating: ratingValue,
        comment,
      },
      {
        returning: true,
      }
    );

    // Invalidate cache
    await redis.del(`store:${storeId}:avg_rating`);

    return { rating: Array.isArray(rating) ? rating[0] : rating, created };
  }

  async updateRating(ratingId, userId, ratingValue, comment) {
    const rating = await Rating.findByPk(ratingId);

    if (!rating) {
      throw new Error('Rating not found');
    }

    if (rating.user_id !== userId) {
      throw new Error('You can only update your own ratings');
    }

    rating.rating = ratingValue;
    if (comment !== undefined) {
      rating.comment = comment;
    }

    await rating.save();

    // Invalidate cache
    await redis.del(`store:${rating.store_id}:avg_rating`);

    return rating;
  }

  async getRatingById(id) {
    const rating = await Rating.findByPk(id, {
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email'],
        },
        {
          model: Store,
          as: 'store',
          attributes: ['id', 'name'],
        },
      ],
    });

    if (!rating) {
      throw new Error('Rating not found');
    }

    return rating;
  }

  async getUserRatings(userId) {
    const ratings = await Rating.findAll({
      where: { user_id: userId },
      include: [
        {
          model: Store,
          as: 'store',
          attributes: ['id', 'name', 'address'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    return ratings;
  }
}

module.exports = new RatingService();
