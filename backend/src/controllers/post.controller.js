import { Post } from '../models/Post.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { uploadImage, uploadImages } from '../services/image.service.js';
import {
  buildPostFilter,
  findFeaturedPost,
  findPostById,
  listPosts,
  listPostsByAuthor,
} from '../services/post.service.js';

// form sends tags as a comma-separated string
function parseTags(raw) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw !== 'string') return [];
  return raw.split(',');
}

// on edit the client sends URLs of already-uploaded extras it wants to keep
function parseExistingImages(raw) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw !== 'string' || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function ensureOwner(post, user) {
  if (post.author._id.toString() !== user.id) {
    throw ApiError.forbidden('You can only change your own posts.');
  }
}

export const getPosts = asyncHandler(async (req, res) => {
  const filter = buildPostFilter(req.query);
  const posts = await listPosts(filter);
  res.json({ posts });
});

export const getFeatured = asyncHandler(async (_req, res) => {
  const post = await findFeaturedPost();
  res.json({ post });
});

export const getMyPosts = asyncHandler(async (req, res) => {
  const posts = await listPostsByAuthor(req.user.id);
  res.json({ posts });
});

export const getPost = asyncHandler(async (req, res) => {
  const post = await findPostById(req.params.id);
  if (!post) throw ApiError.notFound('That object is not in the collection.');
  res.json({ post });
});

export const createPost = asyncHandler(async (req, res) => {
  const coverFile = req.files?.cover?.[0];
  if (!coverFile) {
    throw ApiError.badRequest('A cover image is required.');
  }

  const [coverImage, images] = await Promise.all([
    uploadImage(coverFile),
    uploadImages(req.files?.images || []),
  ]);

  const post = await Post.create({
    title: req.body.title,
    status: req.body.status,
    category: req.body.category,
    mood: req.body.mood,
    location: req.body.location,
    dateFoundOrLost: req.body.dateFoundOrLost,
    story: req.body.story,
    tags: parseTags(req.body.tags),
    coverImage,
    images,
    author: req.user.id,
  });

  res.status(201).json({ post: await post.populate('author', 'displayName') });
});

export const updatePost = asyncHandler(async (req, res) => {
  const post = await findPostById(req.params.id);
  if (!post) throw ApiError.notFound('That object is not in the collection.');
  ensureOwner(post, req.user);

  // only overwrite fields the client actually sent
  const fields = ['title', 'status', 'category', 'mood', 'location', 'dateFoundOrLost', 'story'];
  for (const field of fields) {
    if (req.body[field] !== undefined) post[field] = req.body[field];
  }
  if (req.body.tags !== undefined) post.tags = parseTags(req.body.tags);

  const coverFile = req.files?.cover?.[0];
  if (coverFile) post.coverImage = await uploadImage(coverFile);

  const kept = parseExistingImages(req.body.existingImages);
  const added = await uploadImages(req.files?.images || []);
  post.images = [...kept, ...added];

  await post.save();
  res.json({ post });
});

export const deletePost = asyncHandler(async (req, res) => {
  const post = await findPostById(req.params.id);
  if (!post) throw ApiError.notFound('That object is not in the collection.');
  ensureOwner(post, req.user);

  await post.deleteOne();
  res.json({ message: 'Post removed from the collection.' });
});
