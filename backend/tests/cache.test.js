const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');
const redis = require('../src/config/redis');

describe('Redis Cache Tests', () => {
  let adminToken;
  let ownerToken;
  let storeId;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    // Create admin
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Cache Test Admin Account User',
        email: 'cacheadmin@example.com',
        password: 'Admin@123',
        role: 'system_admin',
        address: '123 Cache Admin Street, Test City',
      });

    const adminLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'cacheadmin@example.com',
        password: 'Admin@123',
      });

    adminToken = adminLogin.body.data.accessToken;

    // Create store owner
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Cache Test Store Owner Account',
        email: 'cacheowner@example.com',
        password: 'Owner@123',
        role: 'store_owner',
        address: '456 Cache Owner Street, Test City',
      });

    const ownerLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'cacheowner@example.com',
        password: 'Owner@123',
      });

    ownerToken = ownerLogin.body.data.accessToken;

    // Create store
    const storeRes = await request(app)
      .post('/api/owner/stores')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        name: 'Cache Test Store Name',
        email: 'cachestore@test.com',
        address: '789 Cache Store Boulevard, Test City, State 12345',
      });

    storeId = storeRes.body.data.id;
  });

  afterAll(async () => {
    await redis.quit();
    await sequelize.close();
  });

  describe('Dashboard Cache', () => {
    it('should cache dashboard stats', async () => {
      // First call - cache miss
      await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${adminToken}`);

      // Check if cached
      const cached = await redis.get('dashboard:stats');
      expect(cached).not.toBeNull();

      const cachedData = JSON.parse(cached);
      expect(cachedData).toHaveProperty('totalUsers');
      expect(cachedData).toHaveProperty('totalStores');
    });

    it('should return cached dashboard on second call', async () => {
      const res1 = await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${adminToken}`);

      const res2 = await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res1.body.data).toEqual(res2.body.data);
    });
  });

  describe('Average Rating Cache', () => {
    it('should cache average rating', async () => {
      // Create a rating first
      const userRes = await request(app)
        .post('/api/auth/signup')
        .send({
          name: 'Cache Test User Account Name',
          email: 'cacheuser@example.com',
          password: 'User@123',
          role: 'normal_user',
          address: '101 Cache User Street, Test City',
        });

      const userLogin = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'cacheuser@example.com',
          password: 'User@123',
        });

      const userToken = userLogin.body.data.accessToken;

      await request(app)
        .post(`/api/user/stores/${storeId}/ratings`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          rating: 5,
          comment: 'Excellent!',
        });

      // First call - should cache
      await request(app)
        .get(`/api/user/stores/${storeId}/average-rating`)
        .set('Authorization', `Bearer ${userToken}`);

      // Check if cached
      const cached = await redis.get(`store:${storeId}:avg_rating`);
      expect(cached).not.toBeNull();
    });

    it('should invalidate cache when new rating is added', async () => {
      // Create another user
      await request(app)
        .post('/api/auth/signup')
        .send({
          name: 'Cache Test User Two Account Name',
          email: 'cacheuser2@example.com',
          password: 'User@123',
          role: 'normal_user',
          address: '202 Cache User Two Street, Test City',
        });

      const user2Login = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'cacheuser2@example.com',
          password: 'User@123',
        });

      const user2Token = user2Login.body.data.accessToken;

      // Get cached value
      const res1 = await request(app)
        .get(`/api/user/stores/${storeId}/average-rating`)
        .set('Authorization', `Bearer ${user2Token}`);

      const avgBefore = res1.body.data.averageRating;

      // Add new rating - should invalidate cache
      await request(app)
        .post(`/api/user/stores/${storeId}/ratings`)
        .set('Authorization', `Bearer ${user2Token}`)
        .send({
          rating: 3,
          comment: 'Average experience',
        });

      // Get new average - should be recalculated
      const res2 = await request(app)
        .get(`/api/user/stores/${storeId}/average-rating`)
        .set('Authorization', `Bearer ${user2Token}`);

      const avgAfter = res2.body.data.averageRating;

      // Average should change (5 + 3) / 2 = 4
      expect(avgAfter).not.toBe(avgBefore);
      expect(avgAfter).toBe(4);
    });
  });

  describe('Cache Expiration', () => {
    it('should expire dashboard cache after TTL', async () => {
      // This test would need to wait for TTL (120s) which is impractical
      // Instead, we verify cache has a TTL set
      await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${adminToken}`);

      const ttl = await redis.ttl('dashboard:stats');
      expect(ttl).toBeGreaterThan(0);
      expect(ttl).toBeLessThanOrEqual(120);
    });

    it('should expire average rating cache after TTL', async () => {
      const userLogin = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'cacheuser@example.com',
          password: 'User@123',
        });

      const userToken = userLogin.body.data.accessToken;

      await request(app)
        .get(`/api/user/stores/${storeId}/average-rating`)
        .set('Authorization', `Bearer ${userToken}`);

      const ttl = await redis.ttl(`store:${storeId}:avg_rating`);
      expect(ttl).toBeGreaterThan(0);
      expect(ttl).toBeLessThanOrEqual(300);
    });
  });
});
