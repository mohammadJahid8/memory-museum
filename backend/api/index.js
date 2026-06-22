// vercel entry point. lazy import inside the handler so a bad config surfaces as a 500, not a module-load crash
let appPromise;

async function bootstrap() {
  const [{ createApp }, { connectDatabase }] = await Promise.all([
    import('../src/app.js'),
    import('../src/config/db.js'),
  ]);
  await connectDatabase();
  return createApp();
}

function getApp() {
  if (!appPromise) appPromise = bootstrap();
  return appPromise;
}

export default async function handler(req, res) {
  let app;
  try {
    app = await getApp();
  } catch (error) {
    console.error('Backend failed to start:', error);
    // Clear the cache so the next request retries once the config is fixed.
    appPromise = undefined; // clear cache so the next request retries
    res.status(500).json({ message: error.message || 'The server failed to start.' });
    return;
  }
  return app(req, res);
}
