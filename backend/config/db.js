import mongoose from 'mongoose';

/**
 * Connect to MongoDB using the configured MONGODB_URI (or legacy MONGO_URI).
 * Returns true when connected. Failures are reported without exposing credentials.
 */
const connectDB = async () => {
  const mongoUri = (process.env.MONGODB_URI || process.env.MONGO_URI)?.trim();

  if (!mongoUri) {
    throw new Error('MONGODB_URI is required to connect to MongoDB.');
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });
    console.log('[DB] MongoDB connected.');
    return true;
  } catch (error) {
    const message = String(error?.message || 'Unknown MongoDB connection error')
      .split(mongoUri).join('[MongoDB URI redacted]')
      .replace(/(password|token|secret|authorization)\s*[:=]\s*[^\s,;]+/gi, '$1=[redacted]');
    console.error(`[DB] MongoDB connection failed (${error?.name || 'Error'}): ${message}`);
    throw new Error('MongoDB connection failed. Verify MONGODB_URI, database credentials, network access, and Atlas IP access list.');
  }
};

export default connectDB;
