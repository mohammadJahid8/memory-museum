import { Router } from 'express';
import { CATEGORIES, MAX_EXTRA_IMAGES, MOODS, STATUSES } from '../constants.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    categories: CATEGORIES,
    moods: MOODS,
    statuses: STATUSES,
    maxExtraImages: MAX_EXTRA_IMAGES,
  });
});

export default router;
