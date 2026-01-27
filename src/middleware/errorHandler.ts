import { Request, Response, NextFunction } from 'express';

interface AppError extends Error {
  status?: number;
  statusCode?: number;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  // For security, mask 500 errors but return specific messages for client errors (4xx)
  const message = status === 500 ? 'Internal Server Error' : err.message;

  // Only log 500 errors to avoid log flooding with client errors
  if (status === 500) {
    console.error(err.stack);
  }

  res.status(status).json({ error: message });
};
