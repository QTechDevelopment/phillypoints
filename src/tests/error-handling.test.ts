import { describe, it, expect, vi } from 'vitest';
import { Request, Response, NextFunction } from 'express';
import { errorHandler } from '../middleware/errorHandler';

describe('Error Handling Middleware', () => {
  it('should log stack trace and respond with 500 JSON', () => {
    // Mock Request
    const req = {} as Request;

    // Mock Response
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    } as unknown as Response;

    // Mock NextFunction
    const next = vi.fn() as NextFunction;

    // Create an error
    const error = new Error('Test Error');
    error.stack = 'Error: Test Error\n    at ...';

    // Spy on console.error
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    // Call middleware
    errorHandler(error, req, res, next);

    // Assertions
    expect(consoleSpy).toHaveBeenCalledWith(error.stack);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ error: 'Internal Server Error' });

    // Cleanup
    consoleSpy.mockRestore();
  });
});
