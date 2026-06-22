import multer from 'multer';
import { ApiError } from '../utils/ApiError.js';
import { MAX_EXTRA_IMAGES } from '../constants.js';

const MAX_FILE_SIZE = 8 * 1024 * 1024;

// kept in memory and streamed to cloudinary, never written to disk
const storage = multer.memoryStorage();

function fileFilter(_req, file, cb) {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(ApiError.badRequest('Only image files can be uploaded.'));
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE },
});

export const uploadPostImages = (req, res, next) => {
  const handler = upload.fields([
    { name: 'cover', maxCount: 1 },
    { name: 'images', maxCount: MAX_EXTRA_IMAGES },
  ]);

  handler(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return next(ApiError.badRequest('Each image must be 8 MB or smaller.'));
      }
      if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return next(
          ApiError.badRequest(
            `You can attach at most ${MAX_EXTRA_IMAGES} extra images.`
          )
        );
      }
      return next(ApiError.badRequest(err.message));
    }
    return next(err);
  });
};
