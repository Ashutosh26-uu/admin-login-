const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const Admin = require('../models/Admin');

const JWT_SECRET = process.env.JWT_SECRET || 'admin_secret_key';

const login = async (email, password, twoFactorToken) => {
  const admin = await Admin.findOne({ email, isActive: true });
  if (!admin || !bcrypt.compareSync(password, admin.password)) {
    throw new Error('Invalid credentials');
  }

  if (admin.twoFactorSecret) {
    const verified = speakeasy.totp.verify({
      secret: admin.twoFactorSecret,
      encoding: 'base32',
      token: twoFactorToken,
      window: 1
    });
    if (!verified) throw new Error('Invalid 2FA token');
  }

  admin.lastLogin = new Date();
  await admin.save();

  return jwt.sign({ id: admin._id, role: admin.role }, JWT_SECRET, { expiresIn: '2h' });
};

const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

module.exports = { login, verifyToken };