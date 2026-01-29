import { Request, Response, NextFunction } from 'express';

// Define an interface for errors with status code
interface AppError extends Error {
  status?: number;
  statusCode?: number;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);

  const status = err.status || err.statusCode || 500;

  // Mask server errors
  if (status >= 500) {
    res.status(500).json({ error: 'Internal Server Error' });
  } else {
    // Return client errors with message
    res.status(status).json({ error: err.message });
  }
};
