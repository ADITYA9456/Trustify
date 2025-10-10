'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasMany(models.Rating, { foreignKey: 'user_id', as: 'ratings' });
      User.hasMany(models.Store, { foreignKey: 'owner_id', as: 'stores' });
      User.hasMany(models.RefreshToken, { foreignKey: 'user_id', as: 'refreshTokens' });
    }

    toJSON() {
      const values = { ...this.get() };
      delete values.password;
      return values;
    }
  }

  User.init(
    {
      name: {
        type: DataTypes.STRING(60),
        allowNull: false,
        validate: {
          len: {
            args: [20, 60],
            msg: 'Name must be between 20 and 60 characters',
          },
        },
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          msg: 'Email already exists',
        },
        validate: {
          isEmail: {
            msg: 'Must be a valid email address',
          },
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM('system_admin', 'normal_user', 'store_owner'),
        allowNull: false,
        defaultValue: 'normal_user',
      },
      address: {
        type: DataTypes.STRING(400),
        allowNull: true,
        validate: {
          len: {
            args: [0, 400],
            msg: 'Address must not exceed 400 characters',
          },
        },
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
      timestamps: true,
    }
  );

  return User;
};
