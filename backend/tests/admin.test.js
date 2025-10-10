const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

describe('Admin API Tests', () => {
  let adminToken;
  let userToken;
  let userId;
  let storeId;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    // Create admin
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'System Admin Test Account User',
        email: 'admin@example.com',
        password: 'Admin@123',
        role: 'system_admin',
        address: '123 Admin Street, Test City',
      });

    const adminLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@example.com',
        password: 'Admin@123',
      });

    adminToken = adminLogin.body.data.accessToken;

    // Create normal user
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Normal User For Admin Test Account',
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

    // Create store owner and store
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Store Owner For Admin Test Account',
        email: 'owner@example.com',
        password: 'Owner@123',
        role: 'store_owner',
        address: '789 Owner Street, Test City',
      });

    const ownerLogin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'owner@example.com',
        password: 'Owner@123',
      });

    const storeRes = await request(app)
      .post('/api/owner/stores')
      .set('Authorization', `Bearer ${ownerLogin.body.data.accessToken}`)
      .send({
        name: 'Admin Test Store Name',
        email: 'adminstore@test.com',
        address: '101 Store Boulevard, Test City, State 12345',
      });

    storeId = storeRes.body.data.id;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('GET /api/admin/dashboard', () => {
    it('should get dashboard stats as admin', async () => {
      const res = await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('totalUsers');
      expect(res.body.data).toHaveProperty('totalStores');
      expect(res.body.data).toHaveProperty('totalRatings');
      expect(res.body.data).toHaveProperty('totalAdmins');
      expect(res.body.data).toHaveProperty('totalOwners');
      expect(res.body.data).toHaveProperty('totalNormalUsers');
    });

    it('should fail to get dashboard as normal user', async () => {
      const res = await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/admin/users', () => {
    it('should get all users as admin', async () => {
      const res = await request(app)
        .get('/api/admin/users')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data.users)).toBe(true);
      expect(res.body.data).toHaveProperty('pagination');
    });

    it('should get users with pagination', async () => {
      const res = await request(app)
        .get('/api/admin/users?page=1&limit=2')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.users.length).toBeLessThanOrEqual(2);
    });

    it('should fail to get users as normal user', async () => {
      const res = await request(app)
        .get('/api/admin/users')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/admin/users', () => {
    it('should create user as admin', async () => {
      const res = await request(app)
        .post('/api/admin/users')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Admin Created User Account Name',
          email: 'admincreated@example.com',
          password: 'Created@123',
          role: 'normal_user',
          address: '999 Created Street, Test City',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toBe('admincreated@example.com');
      userId = res.body.data.id;
    });

    it('should fail to create user as normal user', async () => {
      const res = await request(app)
        .post('/api/admin/users')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Unauthorized User Account Name',
          email: 'unauthorized@example.com',
          password: 'Unauth@123',
          role: 'normal_user',
        });

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
    });
  });

  describe('PUT /api/admin/users/:id', () => {
    it('should update user as admin', async () => {
      const res = await request(app)
        .put(`/api/admin/users/${userId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Updated Admin Created User Name',
          role: 'store_owner',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe('Updated Admin Created User Name');
      expect(res.body.data.role).toBe('store_owner');
    });

    it('should fail to update user as normal user', async () => {
      const res = await request(app)
        .put(`/api/admin/users/${userId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Hacked User Name By Normal User',
        });

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
    });
  });

  describe('DELETE /api/admin/users/:id', () => {
    it('should delete user as admin', async () => {
      const res = await request(app)
        .delete(`/api/admin/users/${userId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should return 404 after deletion', async () => {
      const res = await request(app)
        .put(`/api/admin/users/${userId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Should Fail' });

      expect(res.statusCode).toBe(404);
      expect(res.body.success).toBe(false);
    });

    it('should fail to delete user as normal user', async () => {
      const res = await request(app)
        .delete(`/api/admin/users/1`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toBe(403);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/admin/stores', () => {
    it('should get all stores as admin', async () => {
      const res = await request(app)
        .get('/api/admin/stores')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data.stores)).toBe(true);
    });
  });

  describe('PUT /api/admin/stores/:id', () => {
    it('should update store as admin', async () => {
      const res = await request(app)
        .put(`/api/admin/stores/${storeId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Admin Updated Store Name',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe('Admin Updated Store Name');
    });
  });

  describe('DELETE /api/admin/stores/:id', () => {
    it('should delete store as admin', async () => {
      const res = await request(app)
        .delete(`/api/admin/stores/${storeId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });
});
