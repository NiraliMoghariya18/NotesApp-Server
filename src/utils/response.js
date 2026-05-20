/**
 * Consistent response format
 */
const successResponse = (res, statusCode, data, message = 'Success') => {
  return res.status(statusCode).json({
    success: true,
    data,
    message
  });
};

const errorResponse = (res, statusCode, message = 'Error', data = {}) => {
  return res.status(statusCode).json({
    success: false,
    data,
    message
  });
};

module.exports = {
  successResponse,
  errorResponse
};
