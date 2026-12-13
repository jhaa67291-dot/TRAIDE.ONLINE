import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config/env.js';
import { requestContextMiddleware, sendError } from './middleware/auth.js';
import v1Routes from './routes/v1Routes.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: config.corsOrigins,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(requestContextMiddleware);

  const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use('/v1', limiter);

  app.use('/v1', v1Routes);

  app.use((req, res) => {
    sendError(res, req, 404, 'NOT_FOUND', `Route ${req.method} ${req.originalUrl} not found.`);
  });

  app.use((err, req, res, _next) => {
    console.error(`[ERROR] requestId=${req.requestId}`, err);
    sendError(res, req, err.status || 500, err.code || 'INTERNAL_ERROR', err.message || 'Internal server error.');
  });

  return app;
}
