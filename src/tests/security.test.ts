import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../app';

describe('Security Controls', () => {
  describe('Payload Limits', () => {
    it('should reject payload > 10kb with 413 Payload Too Large', async () => {
      // 11kb payload
      const largeData = 'a'.repeat(1024 * 11);
      const response = await request(app)
        .get('/')
        .send({ data: largeData });

      expect(response.status).toBe(413);
      // Verify generic error message or specific one, but mostly status code
    });

    it('should accept payload < 10kb', async () => {
      // 9kb payload
      const smallData = 'a'.repeat(1024 * 9);
      const response = await request(app)
        .get('/')
        .send({ data: smallData });

      expect(response.status).toBe(200);
    });
  });
});
