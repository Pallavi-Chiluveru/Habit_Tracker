import mongoose from 'mongoose';
import { sendSuccess } from '../utils/apiResponse.js';

const DB_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

/**
 * @desc    Check API and database health status
 * @route   GET /api/health
 * @access  Public
 */
export const getHealthStatus = (_req, res) => {
  const dbState = DB_STATES[mongoose.connection.readyState] || 'unknown';
  const ready = mongoose.connection.readyState === 1;
  res.status(ready ? 200 : 503);

  return sendSuccess(res, {
    statusCode: ready ? 200 : 503,
    message: ready ? 'HabitFlow API is healthy' : 'HabitFlow API database is unavailable',
    data: {
      service: 'HabitFlow API',
      status: ready ? 'ok' : 'unavailable',
      environment: process.env.NODE_ENV || 'development',
      database: dbState,
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    },
  });
};
