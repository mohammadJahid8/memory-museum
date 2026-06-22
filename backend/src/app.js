import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import apiRoutes from './routes/index.js';
import { errorHandler, notFound } from './middleware/error.js';

// kept separate from server.js so it can be imported without opening a port
export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.clientOrigins.length ? env.clientOrigins : true,
    })
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use('/api', apiRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
