'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const users = await queryInterface.sequelize.query(
      `SELECT id, role from users WHERE role = 'store_owner' LIMIT 1;`
    );

    const ownerId = users[0][0]?.id;

    if (!ownerId) {
      console.log('No store owner found, skipping store seeder');
      return;
    }

    await queryInterface.bulkInsert('stores', [
      {
        name: 'Tech Paradise Store',
        email: 'contact@techparadise.com',
        address: '100 Technology Drive, Silicon Valley, CA 94025',
        logo_url: 'https://via.placeholder.com/150',
        owner_id: ownerId,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Fashion Hub Boutique',
        email: 'info@fashionhub.com',
        address: '250 Fashion Street, New York, NY 10001',
        logo_url: 'https://via.placeholder.com/150',
        owner_id: ownerId,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Gourmet Food Market',
        email: 'hello@gourmetfood.com',
        address: '500 Culinary Lane, Chicago, IL 60601',
        logo_url: null,
        owner_id: ownerId,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('stores', null, {});
  },
};
