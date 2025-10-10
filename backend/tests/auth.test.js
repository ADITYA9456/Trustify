const request = require('supertest');
const app = require('../src/app');
const { sequelize, User } = require('../src/models');

describe('Auth API Tests', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('POST /api/auth/signup', () => {
    it('should register a new user successfully', async () => {
      const res = await request(app)
        .post('/api/auth/signup')
        .send({
          name: 'Test User Account Name',
          email: 'test@example.com',
          password: 'Test@123',
          role: 'normal_user',
          address: '123 Test Street',
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('id');
      expect(res.body.data.email).toBe('test@example.com');
    });

    it('should fail with invalid password (no uppercase)', async () => {
      const res = await request(app)
        .post('/api/auth/signup')
        .send({
          name: 'Test User Account Name',
          email: 'test2@example.com',
          password: 'test@123',
          role: 'normal_user',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail with short name', async () => {
      const res = await request(app)
        .post('/api/auth/signup')
        .send({
          name: 'Short',
          email: 'test3@example.com',
          password: 'Test@123',
          role: 'normal_user',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/auth/login', () => {
    beforeAll(async () => {
      await request(app)
        .post('/api/auth/signup')
        .send({
          name: 'Login Test User Account',
          email: 'login@example.com',
          password: 'Login@123',
          role: 'normal_user',
        });
    });

    it('should login successfully with valid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'login@example.com',
          password: 'Login@123',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('accessToken');
      expect(res.body.data).toHaveProperty('refreshToken');
    });

    it('should fail with invalid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'login@example.com',
          password: 'WrongPassword@123',
        });

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });
});
