import { sendError } from '../utils/apiResponse.js';

/**
 * Handle unmatched routes by forwarding a 404 error.
 */
export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

/**
 * Centralized Express error-handling middleware.
 */
export const errorHandler = (err, req, res, _next) => {
  let statusCode = err.status;
  if (!statusCode) {
    if (err.code === 11000) statusCode = 409;
    else if (err.name === 'ValidationError' || err.name === 'CastError' || (err instanceof SyntaxError && 'body' in err)) statusCode = 400;
    else if (err.name === 'MongooseServerSelectionError' || err.name === 'MongoNetworkError' || err.name === 'MongoServerError' || (err.name === 'MongooseError' && /buffering timed out/i.test(err.message))) statusCode = 503;
    else statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  }
  const safeMessage = String(err.message || 'Internal Server Error')
    .replace(/mongodb(?:\+srv)?:\/\/[^\s'"<>]+/gi, '[MongoDB URI redacted]')
    .replace(/(password|token|secret|authorization)\s*[:=]\s*[^\s,;]+/gi, '$1=[redacted]');

  if (statusCode >= 500) {
    console.error(`[API ${statusCode}] ${req.method} ${req.path} (${err.name || 'Error'}): ${safeMessage}`);
  }

  return sendError(res, {
    statusCode,
    message: statusCode === 503 && process.env.NODE_ENV === 'production' ? 'Service temporarily unavailable. Please try again shortly.' : statusCode >= 500 && process.env.NODE_ENV === 'production' ? 'Internal Server Error' : safeMessage,
  });
};
