import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../app';

describe('App Security', () => {
  it('should respond with 200 on health check', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('should have basic security headers from Helmet', async () => {
    const response = await request(app).get('/health');
    expect(response.headers['x-dns-prefetch-control']).toBe('off');
    expect(response.headers['x-frame-options']).toBe('SAMEORIGIN');
    expect(response.headers['strict-transport-security']).toBeDefined();
    expect(response.headers['x-download-options']).toBe('noopen');
    expect(response.headers['x-content-type-options']).toBe('nosniff');
  });

  it('should limit repeated requests to root endpoint', async () => {
    // Send 110 requests. If limit is 100, the 101st should fail.
    const promises = [];
    for (let i = 0; i < 110; i++) {
      promises.push(request(app).get('/'));
    }

    const responses = await Promise.all(promises);
    const tooManyRequests = responses.filter(r => r.status === 429);

    expect(tooManyRequests.length).toBeGreaterThan(0);
  });

  it('should NOT limit requests to health check', async () => {
    // Send 110 requests to health check. All should succeed.
    const promises = [];
    for (let i = 0; i < 110; i++) {
      promises.push(request(app).get('/health'));
    }

    const responses = await Promise.all(promises);
    const failures = responses.filter(r => r.status !== 200);

    expect(failures.length).toBe(0);
  });
});
