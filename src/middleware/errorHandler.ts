import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  // Log the error for internal debugging
  // In a real app, use a proper logger. Suppress in test to avoid cluttering output?
  if (process.env.NODE_ENV !== 'test') {
    console.error(err);
  }

  const statusCode = err.status || 500;

  const response: { message: string; stack?: string } = {
    message: 'Internal Server Error',
  };

  if (process.env.NODE_ENV === 'development') {
    response.message = err.message || 'Internal Server Error';
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};
