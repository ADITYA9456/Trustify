const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models');

describe('User API Tests', () => {
  let accessToken;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    // Create and login a user
    await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Test User For Profile Test',
        email: 'userprofile@example.com',
        password: 'User@123',
        role: 'normal_user',
      });

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'userprofile@example.com',
        password: 'User@123',
      });

    accessToken = loginRes.body.data.accessToken;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('GET /api/user/profile', () => {
    it('should get user profile', async () => {
      const res = await request(app)
        .get('/api/user/profile')
        .set('Authorization', `Bearer ${accessToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toBe('userprofile@example.com');
    });

    it('should fail without token', async () => {
      const res = await request(app).get('/api/user/profile');

      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('PUT /api/user/password', () => {
    it('should update password successfully', async () => {
      const res = await request(app)
        .put('/api/user/password')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          oldPassword: 'User@123',
          newPassword: 'NewUser@123',
        });

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should fail with wrong old password', async () => {
      const res = await request(app)
        .put('/api/user/password')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          oldPassword: 'WrongPassword@123',
          newPassword: 'AnotherNew@123',
        });

      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });
});
