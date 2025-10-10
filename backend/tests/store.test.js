const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

describe('Store API Tests', () => {
  let ownerToken;
  let userToken;
  let storeId;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    // Create store owner
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Store Owner Test User Account',
        email: 'storeowner@example.com',
        password: 'Owner@123',
        role: 'store_owner',
        address: '123 Owner Street, Test City',
      });

    const ownerLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'storeowner@example.com',
        password: 'Owner@123',
      });

    ownerToken = ownerLogin.body.data.accessToken;

    // Create normal user
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Normal User Test Account Name',
        email: 'normaluser@example.com',
        password: 'User@123',
        role: 'normal_user',
        address: '456 User Avenue, Test City',
      });

    const userLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'normaluser@example.com',
        password: 'User@123',
      });

    userToken = userLogin.body.data.accessToken;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('POST /api/owner/stores', () => {
    it('should create a store as owner', async () => {
      const res = await request(app)
        .post('/api/owner/stores')
        .set('Authorization', `Bearer ${ownerToken}`)
        .send({
          name: 'Test Coffee Shop',
          email: 'testcoffee@shop.com',
          address: '789 Coffee Lane, Test City, State 12345',
          logo_url: 'https://example.com/logo.png',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('id');
      expect(res.body.data.name).toBe('Test Coffee Shop');
      storeId = res.body.data.id;
    });

    it('should fail to create store as normal user', async () => {
      const res = await request(app)
        .post('/api/owner/stores')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Unauthorized Store',
          email: 'unauth@store.com',
          address: '999 Unauthorized St, Test City',
        });

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
    });

    it('should fail with invalid email', async () => {
      const res = await request(app)
        .post('/api/owner/stores')
        .set('Authorization', `Bearer ${ownerToken}`)
        .send({
          name: 'Invalid Email Store',
          email: 'notanemail',
          address: '123 Test St',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail with address > 400 chars', async () => {
      const res = await request(app)
        .post('/api/owner/stores')
        .set('Authorization', `Bearer ${ownerToken}`)
        .send({
          name: 'Long Address Store',
          email: 'longaddress@store.com',
          address: 'a'.repeat(401),
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/user/stores', () => {
    it('should get all stores with pagination', async () => {
      const res = await request(app)
        .get('/api/user/stores?page=1&limit=10')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('stores');
      expect(res.body.data).toHaveProperty('pagination');
      expect(Array.isArray(res.body.data.stores)).toBe(true);
    });

    it('should search stores by name', async () => {
      const res = await request(app)
        .get('/api/user/stores?search=Coffee')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.stores.length).toBeGreaterThan(0);
      expect(res.body.data.stores[0].name).toContain('Coffee');
    });

    it('should sort stores by name', async () => {
      const res = await request(app)
        .get('/api/user/stores?sortBy=name&sortOrder=asc')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe('GET /api/user/stores/:id', () => {
    it('should get store by id', async () => {
      const res = await request(app)
        .get(`/api/user/stores/${storeId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.id).toBe(storeId);
      expect(res.body.data.name).toBe('Test Coffee Shop');
    });

    it('should return 404 for non-existent store', async () => {
      const res = await request(app)
        .get('/api/user/stores/99999')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  describe('PUT /api/owner/stores/:id', () => {
    it('should update store as owner', async () => {
      const res = await request(app)
        .put(`/api/owner/stores/${storeId}`)
        .set('Authorization', `Bearer ${ownerToken}`)
        .send({
          name: 'Updated Coffee Shop Name',
          address: '789 Updated Coffee Lane, New City',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe('Updated Coffee Shop Name');
    });

    it('should fail to update another owners store', async () => {
      // Create another owner
      await request(app)
        .post('/api/auth/signup')
        .send({
          name: 'Another Store Owner Account',
          email: 'anotherowner@example.com',
          password: 'Owner@456',
          role: 'store_owner',
          address: '999 Another Street, Test City',
        });

      const anotherLogin = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'anotherowner@example.com',
          password: 'Owner@456',
        });

      const anotherToken = anotherLogin.body.data.accessToken;

      const res = await request(app)
        .put(`/api/owner/stores/${storeId}`)
        .set('Authorization', `Bearer ${anotherToken}`)
        .send({
          name: 'Hacked Store Name',
        });

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
    });
  });

  describe('DELETE /api/owner/stores/:id', () => {
    it('should delete store as owner', async () => {
      const res = await request(app)
        .delete(`/api/owner/stores/${storeId}`)
        .set('Authorization', `Bearer ${ownerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should return 404 after deletion', async () => {
      const res = await request(app)
        .get(`/api/user/stores/${storeId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });
});
