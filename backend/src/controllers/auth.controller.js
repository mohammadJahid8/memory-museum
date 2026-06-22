import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signAuthToken } from '../utils/token.js';

function authResponse(user) {
  return { user: user.toJSON(), token: signAuthToken(user) };
}

export const register = asyncHandler(async (req, res) => {
  const { displayName, email, password } = req.body;

  if (!displayName || !email || !password) {
    throw ApiError.badRequest('Display name, email, and password are all required.');
  }
  if (String(password).length < 8) {
    throw ApiError.badRequest('Password must be at least 8 characters.');
  }

  const existing = await User.findOne({ email: String(email).toLowerCase() });
  if (existing) {
    throw ApiError.conflict('An account with that email already exists.');
  }

  const user = await User.create({
    displayName,
    email,
    passwordHash: await User.hashPassword(password),
  });

  res.status(201).json(authResponse(user));
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw ApiError.badRequest('Email and password are required.');
  }

  // passwordHash is select:false
  const user = await User.findOne({ email: String(email).toLowerCase() }).select(
    '+passwordHash'
  );

  // same message either way so we don't reveal which accounts exist
  if (!user || !(await user.verifyPassword(password))) {
    throw ApiError.unauthorized('Email or password is incorrect.');
  }

  res.json(authResponse(user));
});

// no server session to destroy with stateless jwts; client just drops the token
export const logout = asyncHandler(async (_req, res) => {
  res.json({ message: 'Logged out.' });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: req.user.toJSON() });
});
