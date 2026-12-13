import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';
import resourceRoutes from '../routes/resourceRoutes.js';

const userId = new mongoose.Types.ObjectId().toString();
const otherUserId = new mongoose.Types.ObjectId().toString();
const recordId = new mongoose.Types.ObjectId().toString();

test('habits, tasks, goals, and study sessions require auth and scope CRUD to the signed-in user', async () => {
  const originalSecret = process.env.JWT_SECRET;
  const originalFindById = User.findById;
  const resourceNames = ['habits', 'tasks', 'goals', 'study-sessions'];
  const originalMethods = new Map();
  const calls = [];
  process.env.JWT_SECRET = 'test-only-signing-secret-long-enough-for-resource-tests';
  User.findById = () => ({ select: async () => ({ id: userId, timezone: 'UTC' }) });

  for (const resource of resourceNames) {
    const Model = mongoose.model(`Record_${resource.replaceAll('-', '_')}`);
    originalMethods.set(Model, { find: Model.find, create: Model.create, findOneAndUpdate: Model.findOneAndUpdate, deleteOne: Model.deleteOne });
    Model.find = (filter) => {
      calls.push({ operation: 'list', resource, filter });
      return { sort: () => ({ lean: async () => [] }) };
    };
    Model.create = async (data) => {
      calls.push({ operation: 'create', resource, data });
      return { ...data, _id: recordId };
    };
    Model.findOneAndUpdate = async (filter, update) => {
      calls.push({ operation: 'update', resource, filter, update });
      return { _id: recordId, ...update.$set };
    };
    Model.deleteOne = async (filter) => {
      calls.push({ operation: 'delete', resource, filter });
      return { deletedCount: 1 };
    };
  }

  const app = express();
  app.use(express.json());
  app.use('/api', resourceRoutes);
  const server = await new Promise((resolve) => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
  });
  const baseUrl = `http://127.0.0.1:${server.address().port}/api`;
  const token = jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: '1h' });

  try {
    for (const resource of resourceNames) {
      const unauthenticated = await fetch(`${baseUrl}/${resource}`);
      assert.equal(unauthenticated.status, 401, `${resource} must reject unauthenticated reads`);

      const headers = { authorization: `Bearer ${token}`, 'content-type': 'application/json' };
      assert.equal((await fetch(`${baseUrl}/${resource}`, { headers })).status, 200);

      const created = await fetch(`${baseUrl}/${resource}`, {
        method: 'POST', headers,
        body: JSON.stringify({ title: `A ${resource} record`, subject: 'Study', user: otherUserId }),
      });
      assert.equal(created.status, 201);

      const updated = await fetch(`${baseUrl}/${resource}/${recordId}`, {
        method: 'PATCH', headers, body: JSON.stringify({ title: 'Updated record', user: otherUserId }),
      });
      assert.equal(updated.status, 200);

      const removed = await fetch(`${baseUrl}/${resource}/${recordId}`, { method: 'DELETE', headers });
      assert.equal(removed.status, 200);
    }

    for (const call of calls) {
      if (call.filter) assert.equal(String(call.filter.user), userId, `${call.operation} must be user-scoped`);
      if (call.data) assert.equal(String(call.data.user), userId, 'created record owner must come from the verified token');
      if (call.update) assert.equal(Object.hasOwn(call.update.$set, 'user'), false, 'clients cannot transfer record ownership');
    }
  } finally {
    server.closeAllConnections?.();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    User.findById = originalFindById;
    for (const [Model, methods] of originalMethods) Object.assign(Model, methods);
    if (originalSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = originalSecret;
  }
});
