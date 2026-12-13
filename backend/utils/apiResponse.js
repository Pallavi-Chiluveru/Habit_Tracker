/**
 * Send a standardized JSON success response.
 */
export const sendSuccess = (res, { statusCode = 200, message = 'Success', data = null } = {}) => {
  const payload = {
    success: true,
    message,
  };

  if (data !== null) {
    payload.data = data;
  }

  return res.status(statusCode).json(payload);
};

/**
 * Send a standardized JSON error response.
 */
export const sendError = (res, { statusCode = 500, message = 'Internal Server Error', stack } = {}) => {
  const payload = {
    success: false,
    message,
  };

  if (stack && process.env.NODE_ENV !== 'production') {
    payload.stack = stack;
  }

  return res.status(statusCode).json(payload);
};
