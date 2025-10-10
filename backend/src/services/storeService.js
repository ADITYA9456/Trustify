const { Store, User, Rating } = require('../models');
const { Op } = require('sequelize');
const redis = require('../config/redis');

class StoreService {
  async getAllStores(page = 1, limit = 10, search = '', sortBy = 'createdAt', sortOrder = 'DESC') {
    const offset = (page - 1) * limit;

    const whereClause = search
      ? {
          [Op.or]: [
            { name: { [Op.like]: `%${search}%` } },
            { address: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { rows: stores, count } = await Store.findAndCountAll({
      where: whereClause,
      limit,
      offset,
      order: [[sortBy, sortOrder]],
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    return {
      stores,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async getStoreById(id) {
    const store = await Store.findByPk(id, {
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    if (!store) {
      throw new Error('Store not found');
    }

    return store;
  }

  async createStore(storeData) {
    const store = await Store.create(storeData);
    return store;
  }

  async updateStore(id, storeData) {
    const store = await Store.findByPk(id);

    if (!store) {
      throw new Error('Store not found');
    }

    await store.update(storeData);

    // Invalidate cache
    await redis.del(`store:${id}:avg_rating`);

    return store;
  }

  async deleteStore(id) {
    const store = await Store.findByPk(id);

    if (!store) {
      throw new Error('Store not found');
    }

    await store.destroy();

    // Invalidate cache
    await redis.del(`store:${id}:avg_rating`);
  }

  async getStoresByOwner(ownerId) {
    const stores = await Store.findAll({
      where: { owner_id: ownerId },
      include: [
        {
          model: Rating,
          as: 'ratings',
        },
      ],
    });

    return stores;
  }

  async getStoreRatings(storeId, page = 1, limit = 10) {
    const offset = (page - 1) * limit;

    const { rows: ratings, count } = await Rating.findAndCountAll({
      where: { store_id: storeId },
      limit,
      offset,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    return {
      ratings,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      },
    };
  }

  async getAverageRating(storeId) {
    // Check cache first
    const cacheKey = `store:${storeId}:avg_rating`;
    const cached = await redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }

    const store = await Store.findByPk(storeId);

    if (!store) {
      throw new Error('Store not found');
    }

    const ratings = await Rating.findAll({
      where: { store_id: storeId },
      attributes: ['rating'],
    });

    if (ratings.length === 0) {
      return {
        storeId,
        averageRating: 0,
        totalRatings: 0,
      };
    }

    const sum = ratings.reduce((acc, rating) => acc + rating.rating, 0);
    const average = sum / ratings.length;

    const result = {
      storeId,
      averageRating: parseFloat(average.toFixed(2)),
      totalRatings: ratings.length,
    };

    // Cache for 5 minutes
    await redis.setex(cacheKey, 300, JSON.stringify(result));

    return result;
  }
}

module.exports = new StoreService();
