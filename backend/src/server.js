import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

async function start() {
  try {
    await connectDatabase();
    console.log('Connected to MongoDB.');

    const app = createApp();
    app.listen(env.port, () => {
      console.log(`Museum API listening on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start the server:', error.message);
    process.exit(1);
  }
}

start();
