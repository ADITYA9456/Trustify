const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { jwtSecret, jwtAccessExpiration } = require('../config/jwt');

class AuthService {
  async signup(userData) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = await User.create({
      ...userData,
      password: hashedPassword,
    });

    return user;
  }

  async login(email, password) {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    const accessToken = this.generateAccessToken(user.id);

    return {
      user,
      accessToken,
    };
  }

  async logout() {
    return { message: 'Logged out successfully' };
  }

  generateAccessToken(userId) {
    return jwt.sign({ userId }, jwtSecret, { expiresIn: jwtAccessExpiration });
  }
}

module.exports = new AuthService();
