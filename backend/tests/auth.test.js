import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

test('registration rejects invalid account details', async () => {
  const response = await request(app)
    .post('/api/auth/register')
    .send({ name: '', email: 'not-an-email', password: 'short' });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, 'Validation failed');
  assert.ok(response.body.errors.length >= 3);
});

test('login rejects a missing password', async () => {
  const response = await request(app)
    .post('/api/auth/login')
    .send({ email: 'person@example.com' });

  assert.equal(response.status, 400);
  assert.equal(response.body.message, 'Validation failed');
});
