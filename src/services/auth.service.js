const db = require('../data/db');
const UserModel = require('../models/user.model');
const { generateToken } = require('../utils/jwt');
const bcrypt = require('bcryptjs');

class AuthService {
  async signup(data) {
    const { name, email, password } = data;

    const existingUser = db.users.find(u => u.email === email);
    if (existingUser) {
      const error = new Error('Email already in use');
      error.statusCode = 400;
      throw error;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new UserModel({
      name,
      email,
      password: hashedPassword
    });

    db.users.push(newUser);

    return {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    };
  }

  async login(data) {
    const { email, password } = data;

    const user = db.users.find(u => u.email === email);
    
    if (!user) {
      const error = new Error('Invalid credentials');
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      const error = new Error('Invalid credentials');
      error.statusCode = 401;
      throw error;
    }

    const token = generateToken({ userId: user.id });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    };
  }

  async getCurrentUser(userId) {
    const user = db.users.find(u => u.id === userId);
    
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email
    };
  }
}

module.exports = new AuthService();
