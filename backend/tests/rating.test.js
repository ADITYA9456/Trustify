const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

describe('Rating API Tests', () => {
  let userToken;
  let user2Token;
  let ownerToken;
  let storeId;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    // Create store owner
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Rating Test Store Owner Account',
        email: 'ratingowner@example.com',
        password: 'Owner@123',
        role: 'store_owner',
        address: '123 Rating Owner Street, Test City',
      });

    const ownerLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'ratingowner@example.com',
        password: 'Owner@123',
      });

    ownerToken = ownerLogin.body.data.accessToken;

    // Create store
    const storeRes = await request(app)
      .post('/api/owner/stores')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({
        name: 'Rating Test Restaurant',
        email: 'ratingtest@restaurant.com',
        address: '456 Restaurant Avenue, Test City, State 12345',
      });

    storeId = storeRes.body.data.id;

    // Create user 1
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Rating Test User One Account',
        email: 'ratinguser1@example.com',
        password: 'User@123',
        role: 'normal_user',
        address: '789 User One Street, Test City',
      });

    const user1Login = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'ratinguser1@example.com',
        password: 'User@123',
      });

    userToken = user1Login.body.data.accessToken;

    // Create user 2
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Rating Test User Two Account',
        email: 'ratinguser2@example.com',
        password: 'User@123',
        role: 'normal_user',
        address: '101 User Two Street, Test City',
      });

    const user2Login = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'ratinguser2@example.com',
        password: 'User@123',
      });

    user2Token = user2Login.body.data.accessToken;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('POST /api/user/stores/:id/ratings', () => {
    it('should create a rating for a store', async () => {
      const res = await request(app)
        .post(`/api/user/stores/${storeId}/ratings`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          rating: 5,
          comment: 'Excellent service and food quality!',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.rating).toBe(5);
      expect(res.body.data.comment).toBe('Excellent service and food quality!');
    });

    it('should update existing rating (upsert)', async () => {
      const res = await request(app)
        .post(`/api/user/stores/${storeId}/ratings`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          rating: 4,
          comment: 'Updated: Good but not perfect',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.rating).toBe(4);
      expect(res.body.data.comment).toBe('Updated: Good but not perfect');
    });

    it('should fail with rating < 1', async () => {
      const res = await request(app)
        .post(`/api/user/stores/${storeId}/ratings`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          rating: 0,
          comment: 'Invalid rating',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail with rating > 5', async () => {
      const res = await request(app)
        .post(`/api/user/stores/${storeId}/ratings`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          rating: 6,
          comment: 'Invalid rating',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should create rating without comment', async () => {
      const res = await request(app)
        .post(`/api/user/stores/${storeId}/ratings`)
        .set('Authorization', `Bearer ${user2Token}`)
        .send({
          rating: 3,
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.rating).toBe(3);
    });

    it('should fail to rate non-existent store', async () => {
      const res = await request(app)
        .post('/api/user/stores/99999/ratings')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          rating: 5,
        });

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/user/stores/:id/ratings', () => {
    it('should get all ratings for a store', async () => {
      const res = await request(app)
        .get(`/api/user/stores/${storeId}/ratings`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data.ratings)).toBe(true);
      expect(res.body.data.ratings.length).toBeGreaterThan(0);
    });

    it('should get ratings with pagination', async () => {
      const res = await request(app)
        .get(`/api/user/stores/${storeId}/ratings?page=1&limit=5`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('pagination');
    });
  });

  describe('GET /api/user/stores/:id/average-rating', () => {
    it('should get average rating for a store', async () => {
      const res = await request(app)
        .get(`/api/user/stores/${storeId}/average-rating`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('averageRating');
      expect(res.body.data).toHaveProperty('totalRatings');
      expect(res.body.data.totalRatings).toBe(2);
      // User1: 4 stars, User2: 3 stars -> avg = 3.5
      expect(res.body.data.averageRating).toBe(3.5);
    });

    it('should return 0 for store with no ratings', async () => {
      // Create new store without ratings
      const newStoreRes = await request(app)
        .post('/api/owner/stores')
        .set('Authorization', `Bearer ${ownerToken}`)
        .send({
          name: 'New Store Without Ratings',
          email: 'noratings@store.com',
          address: '999 No Ratings Street, Test City',
        });

      const newStoreId = newStoreRes.body.data.id;

      const res = await request(app)
        .get(`/api/user/stores/${newStoreId}/average-rating`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.averageRating).toBe(0);
      expect(res.body.data.totalRatings).toBe(0);
    });
  });

  describe('GET /api/owner/stores/:id/ratings', () => {
    it('should get ratings as store owner', async () => {
      const res = await request(app)
        .get(`/api/owner/stores/${storeId}/ratings`)
        .set('Authorization', `Bearer ${ownerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data.ratings)).toBe(true);
    });
  });
});
