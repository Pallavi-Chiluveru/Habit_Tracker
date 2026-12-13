import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import '../models/User.js';
import '../routes/resourceRoutes.js';
import { validateRuntimeConfig } from '../config/env.js';
import connectDB from '../config/db.js';

test('User schema requires identity and hides password by default', async () => {
  const User = mongoose.model('User');
  const doc = new User({ name: '', email: 'a@example.com' });
  await assert.rejects(doc.validate(), error => Boolean(error.errors.name && error.errors.password));
  assert.equal(User.schema.path('password').options.select, false);
});

test('resource models require an owning user and validate required titles', async () => {
  const Habit = mongoose.model('Record_habits');
  await assert.rejects(new Habit({ title: 'Walk' }).validate(), error => Boolean(error.errors.user));
  await assert.rejects(new Habit({ user: new mongoose.Types.ObjectId() }).validate(), error => Boolean(error.errors.title));
});

test('all resource collections have user ownership fields', () => {
  for (const name of ['tasks','goals','milestones','study_sessions','subjects','custom_trackers','custom_tracker_entries','events']) assert.ok(mongoose.model(`Record_${name}`).schema.path('user'));
});

test('production config requires HTTPS frontend origins and a non-local database', () => {
  const valid = {
    NODE_ENV: 'production',
    JWT_SECRET: 'test-only-signing-secret-long-enough-123456',
    MONGODB_URI: 'mongodb+srv://db.example.com/HabitTracker',
    CLIENT_URL: 'https://habitflow.example.com',
    COOKIE_SAME_SITE: 'None',
  };
  assert.equal(validateRuntimeConfig(valid), true);
  assert.throws(() => validateRuntimeConfig({ ...valid, MONGODB_URI: 'mongodb+srv://db.example.com/habittracker' }), /database named HabitTracker/);
  assert.throws(() => validateRuntimeConfig({ ...valid, MONGODB_URI: 'mongodb+srv://db.example.com' }), /database named HabitTracker/);
  assert.throws(() => validateRuntimeConfig({ ...valid, MONGODB_URI: 'mongodb://127.0.0.1:27017/HabitTracker' }), /localhost database/);
  assert.throws(() => validateRuntimeConfig({ ...valid, MONGODB_URI: 'mongodb://db.example.com,localhost:27017/HabitTracker' }), /localhost database/);
  assert.throws(() => validateRuntimeConfig({ ...valid, CLIENT_URL: 'http://habitflow.example.com' }), /HTTPS origins/);
});

test('MongoDB connection uses the Atlas URI database and does not override its name', async () => {
  const originalConnect = mongoose.connect;
  const originalUri = process.env.MONGODB_URI;
  let connectionOptions;
  let connectionUri;
  mongoose.connect = async (_uri, options) => {
    connectionUri = _uri;
    connectionOptions = options;
    return {};
  };

  try {
    process.env.MONGODB_URI = 'mongodb+srv://db.example.com/HabitTracker';
    await connectDB();
    assert.equal(connectionUri, 'mongodb+srv://db.example.com/HabitTracker');
    assert.equal(Object.hasOwn(connectionOptions, 'dbName'), false);
  } finally {
    mongoose.connect = originalConnect;
    if (originalUri === undefined) delete process.env.MONGODB_URI;
    else process.env.MONGODB_URI = originalUri;
  }
});
