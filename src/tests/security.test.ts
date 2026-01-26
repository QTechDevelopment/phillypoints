import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../app';

describe('Security Hardening', () => {
  it('should reject JSON payloads larger than 10kb', async () => {
    // 11kb string
    const largePayload = { data: 'x'.repeat(11 * 1024) };

    const response = await request(app)
      .post('/')
      .send(largePayload)
      .set('Content-Type', 'application/json');

    expect(response.status).toBe(413);
  });
});
