require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');
const redis = require('./config/redis');

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully');

    // Test Redis connection
    await redis.ping();
    console.log('✅ Redis connection established successfully');

    // Sync database models
    await sequelize.sync();
    console.log('✅ Database models synchronized');

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📚 API Documentation: http://localhost:${PORT}/api/docs`);
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error);
    process.exit(1);
  }
};

startServer();
