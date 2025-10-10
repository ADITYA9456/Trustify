const { User, Store, Rating } = require('../models');
const redis = require('../config/redis');

class AdminService {
  async getDashboardMetrics() {
    // Check cache first
    const cacheKey = 'admin:dashboard:metrics';
    const cached = await redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }

    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    const usersByRole = await User.findAll({
      attributes: [
        'role',
        [User.sequelize.fn('COUNT', User.sequelize.col('id')), 'count'],
      ],
      group: ['role'],
    });

    const metrics = {
      totalUsers,
      totalStores,
      totalRatings,
      usersByRole: usersByRole.map(u => ({
        role: u.role,
        count: parseInt(u.dataValues.count),
      })),
    };

    // Cache for 2 minutes
    await redis.setex(cacheKey, 120, JSON.stringify(metrics));

    return metrics;
  }

  async getRecentActivity() {
    // Get last 5 users
    const recentUsers = await User.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']],
      attributes: ['id', 'name', 'email', 'role', 'createdAt'],
    });

    // Get last 5 ratings with store and user info
    const recentRatings = await Rating.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']],
      attributes: ['id', 'rating', 'comment', 'createdAt'],
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email'],
        },
        {
          model: Store,
          as: 'store',
          attributes: ['name'],
        },
      ],
    });

    return {
      recentUsers,
      recentRatings,
    };
  }
}

module.exports = new AdminService();
