import { Request, Response, NextFunction } from 'express';

// Define an interface for Errors with status code
interface AppError extends Error {
  status?: number;
  statusCode?: number;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.status || err.statusCode || 500;

  // Log the stack trace for all errors to ensure we have visibility
  console.error(err.stack);

  // Return specific error for 4xx (Client Errors), mask 500 (Server Errors)
  if (statusCode >= 400 && statusCode < 500) {
      // For client errors, it is safe to return the message
      res.status(statusCode).json({ error: err.message });
  } else {
      // For server errors, mask the details
      res.status(500).json({ error: 'Internal Server Error' });
  }
};
