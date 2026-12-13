import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import authRoutes from '../routes/authRoutes.js';

const withAuthServer = async (callback) => {
  const app = express();
  app.use(express.json());
  app.use('/api/auth', authRoutes);
  const server = await new Promise((resolve) => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
  });
  try {
    return await callback(`http://127.0.0.1:${server.address().port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
};

test('registration hashes passwords and login verifies the stored hash', async () => {
  const original = { exists: User.exists, create: User.create, findOne: User.findOne, findById: User.findById };
  const originalSecret = process.env.JWT_SECRET;
  const originalMode = process.env.NODE_ENV;
  let storedUser;
  User.exists = async () => false;
  User.create = async (data) => {
    storedUser = { ...data, id: 'test-user-id', preferences: { theme: 'light', notifications: false } };
    return storedUser;
  };
  User.findOne = (query) => ({ select: async () => query.email === storedUser.email ? storedUser : null });
  User.findById = () => ({ select: async () => ({ id: storedUser.id, name: storedUser.name, email: storedUser.email, preferences: storedUser.preferences, timezone: storedUser.timezone }) });
  process.env.JWT_SECRET = 'test-only-signing-secret-long-enough-for-auth-flow';
  delete process.env.NODE_ENV;

  try {
    await withAuthServer(async (baseUrl) => {
      const registration = await fetch(`${baseUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: 'Test User', email: 'Test@example.com', password: 'test-password-123' }),
      });
      assert.equal(registration.status, 201);
      const registrationData = await registration.json();
      assert.equal(typeof registrationData.token, 'string');
      assert.equal(registrationData.user.email, 'test@example.com');
      assert.notEqual(storedUser.password, 'test-password-123');
      assert.equal(await bcrypt.compare('test-password-123', storedUser.password), true);

      const login = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: 'test@example.com', password: 'test-password-123' }),
      });
      assert.equal(login.status, 200);
      assert.match(login.headers.get('set-cookie'), /HttpOnly/);
      const loginData = await login.json();
      assert.equal(typeof loginData.token, 'string');

      const me = await fetch(`${baseUrl}/api/auth/me`, {
        headers: {
          authorization: `Bearer ${registrationData.token}`,
          cookie: 'habitflow=stale-cookie-token',
        },
      });
      assert.equal(me.status, 200);
      assert.equal((await me.json()).user.email, 'test@example.com');

      const loginMe = await fetch(`${baseUrl}/api/auth/me`, {
        headers: { authorization: `Bearer ${loginData.token}` },
      });
      assert.equal(loginMe.status, 200);
      assert.equal((await loginMe.json()).user.email, 'test@example.com');

      const missing = await fetch(`${baseUrl}/api/auth/me`);
      assert.equal(missing.status, 401);
      const invalid = await fetch(`${baseUrl}/api/auth/me`, { headers: { authorization: 'Bearer invalid-token' } });
      assert.equal(invalid.status, 401);

      const logout = await fetch(`${baseUrl}/api/auth/logout`, { method: 'POST' });
      assert.equal(logout.status, 200);
      const afterLogout = await fetch(`${baseUrl}/api/auth/me`);
      assert.equal(afterLogout.status, 401);
    });
  } finally {
    User.exists = original.exists;
    User.create = original.create;
    User.findOne = original.findOne;
    User.findById = original.findById;
    if (originalSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = originalSecret;
    if (originalMode === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = originalMode;
  }
});

test('registration rejects duplicate emails before creating a user', async () => {
  const originalExists = User.exists;
  const originalCreate = User.create;
  User.exists = async () => true;
  User.create = async () => { throw new Error('Duplicate user must not be created.'); };
  try {
    await withAuthServer(async (baseUrl) => {
      const response = await fetch(`${baseUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: 'Existing User', email: 'existing@example.com', password: 'test-password-123' }),
      });
      assert.equal(response.status, 409);
      assert.match((await response.json()).message, /already exists/i);
    });
  } finally {
    User.exists = originalExists;
    User.create = originalCreate;
  }
});
