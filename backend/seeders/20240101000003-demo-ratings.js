'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const users = await queryInterface.sequelize.query(
      `SELECT id from users WHERE role = 'normal_user' LIMIT 1;`
    );

    const userId = users[0][0]?.id;

    const stores = await queryInterface.sequelize.query(
      `SELECT id from stores LIMIT 3;`
    );

    const storeIds = stores[0].map(s => s.id);

    if (!userId || storeIds.length === 0) {
      console.log('No users or stores found, skipping ratings seeder');
      return;
    }

    const ratings = storeIds.map((storeId, index) => ({
      user_id: userId,
      store_id: storeId,
      rating: 3 + (index % 3),
      comment: `Great store! I really enjoyed shopping here. ${index === 0 ? 'Highly recommended!' : index === 1 ? 'Good selection of products.' : 'Will visit again!'}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    await queryInterface.bulkInsert('ratings', ratings, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('ratings', null, {});
  },
};
