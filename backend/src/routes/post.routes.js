import { Router } from 'express';
import {
  createPost,
  deletePost,
  getFeatured,
  getMyPosts,
  getPost,
  getPosts,
  updatePost,
} from '../controllers/post.controller.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { uploadPostImages } from '../middleware/upload.js';

const router = Router();

router.get('/', optionalAuth, getPosts);
router.get('/featured', getFeatured);
router.get('/mine', requireAuth, getMyPosts);
router.get('/:id', optionalAuth, getPost);

// auth runs before upload parsing
router.post('/', requireAuth, uploadPostImages, createPost);
router.put('/:id', requireAuth, uploadPostImages, updatePost);
router.delete('/:id', requireAuth, deletePost);

export default router;
