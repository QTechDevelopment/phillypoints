import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { errorHandler } from './middleware/errorHandler';

const app = express();

// Security headers
app.use(helmet());

// Health check (before rate limiter)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `windowMs`
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: 'Too many requests from this IP, please try again after 15 minutes',
});

// Apply the rate limiting middleware to all requests
app.use(limiter);

// Parse JSON bodies
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello World' });
});

// Test error route
if (process.env.NODE_ENV === 'test') {
  app.get('/error-test', () => {
    throw new Error('Test Error');
  });
}

// Error handling middleware
app.use(errorHandler);

export default app;
