import { Request, Response, NextFunction } from 'express';

interface AppError extends Error {
  status?: number;
  statusCode?: number;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.status || err.statusCode || 500;

  if (statusCode >= 500) {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
  } else {
    // Log client errors as warnings without stack trace
    console.warn(`Client Error: ${err.message}`);
    res.status(statusCode).json({ error: err.message });
  }
};
