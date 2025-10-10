'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Store extends Model {
    static associate(models) {
      Store.belongsTo(models.User, { foreignKey: 'owner_id', as: 'owner' });
      Store.hasMany(models.Rating, { foreignKey: 'store_id', as: 'ratings' });
    }
  }

  Store.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: 'Store name is required',
          },
        },
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isEmail: {
            msg: 'Must be a valid email address',
          },
        },
      },
      address: {
        type: DataTypes.STRING(400),
        allowNull: false,
        validate: {
          len: {
            args: [1, 400],
            msg: 'Address must be between 1 and 400 characters',
          },
        },
      },
      logo_url: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      owner_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
      },
    },
    {
      sequelize,
      modelName: 'Store',
      tableName: 'stores',
      timestamps: true,
    }
  );

  return Store;
};
