import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../app';

describe('DoS Protection', () => {
  it('should allow small JSON payloads (< 10kb)', async () => {
    const response = await request(app)
      .post('/') // Posting to root, might 404 but should not 413
      .send({ data: 'small payload' })
      .set('Content-Type', 'application/json');

    expect(response.status).not.toBe(413);
  });

  it('should reject large JSON payloads (> 10kb)', async () => {
    const largeData = 'x'.repeat(11000); // ~11kb
    const response = await request(app)
      .post('/')
      .send({ data: largeData })
      .set('Content-Type', 'application/json');

    expect(response.status).toBe(413);
  });
});
