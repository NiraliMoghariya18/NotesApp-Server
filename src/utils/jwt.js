const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key_for_jwt_which_should_be_long';
console.log(JWT_SECRET,"JWT_TOKEN");
const generateToken = (payload) => {
  // Token expiry: DO NOT EXPIRE for now
  return jwt.sign(payload, JWT_SECRET);
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken
};
