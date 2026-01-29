import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../app';

describe('JSON Parsing', () => {
  it('should return 400 for invalid JSON', async () => {
    const response = await request(app)
      .post('/')
      .set('Content-Type', 'application/json')
      .send('{ "invalid": json }'); // Malformed JSON

    expect(response.status).toBe(400);
  });

  it('should return 413 for payload > 10kb', async () => {
    // 11kb payload
    const largePayload = { data: 'x'.repeat(11 * 1024) };
    const response = await request(app)
      .post('/')
      .set('Content-Type', 'application/json')
      .send(largePayload);

    expect(response.status).toBe(413);
  });

  it('should allow payload < 10kb', async () => {
    // 9kb payload
    const smallPayload = { data: 'x'.repeat(9 * 1024) };
    const response = await request(app)
      .post('/')
      .set('Content-Type', 'application/json')
      .send(smallPayload);

    expect(response.status).not.toBe(413);
    // It might be 404 because '/' POST is not defined in app.ts, wait.
    // app.get('/', ...) is defined. app.post('/') is not.
    // So it might return 404.
  });
});
