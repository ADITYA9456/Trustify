module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
  jwtAccessExpiration: process.env.JWT_ACCESS_EXPIRATION || '7d',
};
