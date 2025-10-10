'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    const hashedPasswordOwner = await bcrypt.hash('Owner@123', 10);
    const hashedPasswordUser = await bcrypt.hash('User@123', 10);

    await queryInterface.bulkInsert('users', [
      {
        name: 'System Administrator Account',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'system_admin',
        address: '123 Admin Street, Admin City, AD 12345',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Store Owner Test Account',
        email: 'owner@example.com',
        password: hashedPasswordOwner,
        role: 'store_owner',
        address: '456 Owner Avenue, Store City, SC 67890',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Normal User Test Account',
        email: 'user@example.com',
        password: hashedPasswordUser,
        role: 'normal_user',
        address: '789 User Boulevard, User Town, UT 11111',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  },
};
