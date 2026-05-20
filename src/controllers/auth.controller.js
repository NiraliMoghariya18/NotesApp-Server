const authService = require('../services/auth.service');
const { successResponse } = require('../utils/response');

class AuthController {
  async signup(req, res, next) {
    try {
      const user = await authService.signup(req.body);
      return successResponse(res, 201, user, 'User registered successfully');
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      return successResponse(res, 200, result, 'Login successful');
    } catch (error) {
      next(error);
    }
  }

  async me(req, res, next) {
    try {
      const userId = req.user.userId;
      const user = await authService.getCurrentUser(userId);
      return successResponse(res, 200, user, 'User data fetched successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
