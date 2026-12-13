/**
 * Build CORS options from environment configuration.
 * Supports comma-separated origins in CLIENT_URL.
 */
const getAllowedOrigins = () => {
  const raw = process.env.CLIENT_URL || 'http://localhost:5173';
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map((origin) => {
      try {
        return new URL(origin).origin;
      } catch {
        return origin;
      }
    });
};

const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = getAllowedOrigins();

    // Allow requests with no Origin header (e.g., curl, Postman, server-to-server)
    let requestOrigin;
    try {
      requestOrigin = origin ? new URL(origin).origin : undefined;
    } catch {
      requestOrigin = origin;
    }
    if (!origin || allowedOrigins.includes(requestOrigin)) {
      return callback(null, true);
    }

    const error = new Error('Request origin is not allowed by CORS.');
    error.status = 403;
    return callback(error);
  },
  credentials: true,
};

export default corsOptions;
