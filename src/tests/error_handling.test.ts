import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../app';

describe('Error Handling Security', () => {
  it('should respond with generic error message and no stack trace', async () => {
    // The route /error-test is defined in app.ts for NODE_ENV=test
    const response = await request(app).get('/error-test');

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ message: 'Internal Server Error' });

    // Double check that text doesn't contain secrets just in case
    const text = JSON.stringify(response.body);
    expect(text).not.toContain('Test Error');
    expect(text).not.toContain('at ');
  });
});
