
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app';

describe('DoS Prevention', () => {
  it('should accept small JSON payloads (pass to 404 handler)', async () => {
    const res = await request(app)
      .post('/')
      .send({ small: 'payload' });
    // Since we don't have a POST / route, valid requests fall through to 404
    expect(res.status).toBe(404);
  });

  it('should reject JSON payloads larger than 10kb', async () => {
    // 11KB payload
    const largePayload = { data: 'a'.repeat(11 * 1024) };
    const res = await request(app)
      .post('/')
      .send(largePayload);

    expect(res.status).toBe(413);
  });

  it('should reject extremely large JSON payloads', async () => {
    // 200KB payload
    const hugePayload = { data: 'a'.repeat(200 * 1024) };
    const res = await request(app)
      .post('/')
      .send(hugePayload);

    expect(res.status).toBe(413);
  });
});
