'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Rating extends Model {
    static associate(models) {
      Rating.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
      Rating.belongsTo(models.Store, { foreignKey: 'store_id', as: 'store' });
    }
  }

  Rating.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      store_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'stores',
          key: 'id',
        },
      },
      rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: {
            args: [1],
            msg: 'Rating must be at least 1',
          },
          max: {
            args: [5],
            msg: 'Rating must be at most 5',
          },
        },
      },
      comment: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'Rating',
      tableName: 'ratings',
      timestamps: true,
      indexes: [
        {
          unique: true,
          fields: ['user_id', 'store_id'],
        },
      ],
    }
  );

  return Rating;
};
