import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

test('task endpoints require authentication', async () => {
  const response = await request(app).get('/api/tasks');

  assert.equal(response.status, 401);
  assert.equal(response.body.message, 'Authentication required');
});

test('health endpoint reports API status', async () => {
  const response = await request(app).get('/api/health');

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});
