import { Post } from '../models/Post.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function buildPostFilter({ category, mood, status, search } = {}) {
  const filter = {};

  if (category) filter.category = category;
  if (mood) filter.mood = mood;
  if (status) filter.status = status;

  const term = (search || '').trim();
  if (term) {
    const rx = new RegExp(escapeRegex(term), 'i');
    filter.$or = [
      { title: rx },
      { location: rx },
      { category: rx },
      { mood: rx },
      { story: rx },
      { tags: rx },
    ];
  }

  return filter;
}

const POPULATE_AUTHOR = { path: 'author', select: 'displayName' };

export function listPosts(filter) {
  return Post.find(filter).sort({ createdAt: -1 }).populate(POPULATE_AUTHOR);
}

export function findPostById(id) {
  return Post.findById(id).populate(POPULATE_AUTHOR);
}

export function listPostsByAuthor(authorId) {
  return Post.find({ author: authorId })
    .sort({ createdAt: -1 })
    .populate(POPULATE_AUTHOR);
}

export function findFeaturedPost() {
  return Post.findOne().sort({ createdAt: -1 }).populate(POPULATE_AUTHOR);
}
