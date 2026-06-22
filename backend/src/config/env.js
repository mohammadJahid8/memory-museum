import dotenv from 'dotenv';

dotenv.config();

function read(name, { required = true, fallback } = {}) {
  const value = process.env[name] ?? fallback;
  if (required && (value === undefined || value === '')) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function readList(name, fallback) {
  const raw = process.env[name] ?? fallback ?? '';
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export const env = {
  port: Number(read('PORT', { required: false, fallback: '4000' })),
  // strip trailing slash so origins match the Origin header browsers send
  clientOrigins: readList('CLIENT_ORIGINS', 'http://localhost:5173').map((origin) =>
    origin.replace(/\/+$/, '')
  ),
  mongoUri: read('MONGODB_URI'),
  jwt: {
    secret: read('JWT_SECRET'),
    expiresIn: read('JWT_EXPIRES_IN', { required: false, fallback: '7d' }),
  },
  cloudinary: {
    cloudName: read('CLOUDINARY_CLOUD_NAME'),
    apiKey: read('CLOUDINARY_API_KEY'),
    apiSecret: read('CLOUDINARY_API_SECRET'),
    folder: read('CLOUDINARY_FOLDER', {
      required: false,
      fallback: 'lost-found-memory-museum',
    }),
  },
  isProduction: process.env.NODE_ENV === 'production',
};
