import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { verifyAuthToken } from '../utils/token.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function extractToken(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice('Bearer '.length).trim();
  }
  return null;
}

// required: false keeps the route public but still attaches req.user when a valid token is present
function loadUser({ required }) {
  return asyncHandler(async (req, _res, next) => {
    const token = extractToken(req);

    if (!token) {
      if (required) throw ApiError.unauthorized();
      return next();
    }

    let payload;
    try {
      payload = verifyAuthToken(token);
    } catch {
      throw ApiError.unauthorized('Your session is invalid or has expired.');
    }

    const user = await User.findById(payload.sub);
    if (!user) {
      throw ApiError.unauthorized('Your account could no longer be found.');
    }

    req.user = user;
    next();
  });
}

export const requireAuth = loadUser({ required: true });
export const optionalAuth = loadUser({ required: false });
