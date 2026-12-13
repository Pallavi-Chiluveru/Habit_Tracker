import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import corsOptions from './config/corsOptions.js';
import { validateRuntimeConfig } from './config/env.js';
import apiRoutes from './routes/index.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Core middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, _res, next) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) req.body = {};
  next();
});

// API routes
app.use('/api', apiRoutes);

// Root endpoint
app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Welcome to HabitFlow – Personal Life Management System API',
    healthCheck: '/api/health',
  });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  validateRuntimeConfig();
  const connected = await connectDB();
  if (!connected) throw new Error('MongoDB is required to start HabitFlow. Verify MONGODB_URI and database availability.');

  app.listen(PORT, () => {
    console.log(`[Server] HabitFlow backend listening on port ${PORT} (${process.env.NODE_ENV || 'development'} mode)`);
  });
};

startServer().catch((error) => {
  console.error(`[Server] Startup failed: ${error.message}`);
  process.exitCode = 1;
});

export default app;
