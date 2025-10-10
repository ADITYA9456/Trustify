const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, RefreshToken } = require('../models');
const { jwtSecret, jwtRefreshSecret, jwtAccessExpiration, jwtRefreshExpiration } = require('../config/jwt');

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
    const refreshToken = await this.generateRefreshToken(user.id);

    return {
      user,
      accessToken,
      refreshToken,
    };
  }

  async logout(token) {
    const refreshToken = await RefreshToken.findOne({ where: { token } });

    if (refreshToken) {
      refreshToken.is_revoked = true;
      await refreshToken.save();
    }
  }

  async refreshAccessToken(token) {
    const refreshToken = await RefreshToken.findOne({
      where: { token, is_revoked: false },
    });

    if (!refreshToken) {
      throw new Error('Invalid refresh token');
    }

    if (new Date() > refreshToken.expires_at) {
      throw new Error('Refresh token expired');
    }

    const decoded = jwt.verify(token, jwtRefreshSecret);

    const accessToken = this.generateAccessToken(decoded.userId);

    return accessToken;
  }

  generateAccessToken(userId) {
    return jwt.sign({ userId }, jwtSecret, { expiresIn: jwtAccessExpiration });
  }

  async generateRefreshToken(userId) {
    const token = jwt.sign({ userId }, jwtRefreshSecret, { expiresIn: jwtRefreshExpiration });

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await RefreshToken.create({
      token,
      user_id: userId,
      expires_at: expiresAt,
    });

    return token;
  }
}

module.exports = new AuthService();
