// tests/health.test.js
// Health Check Tests

import request from 'supertest';
import app from '../src/app.js';

describe('Health Check', () => {
  it('should return 200 on health check', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('should return 404 for unknown route', async () => {
    const res = await request(app).get('/unknown-route');
    expect(res.status).toBe(404);
  });
});
