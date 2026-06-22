import { request } from './client';
import type { Meta, Post, PostFilters } from '../types';

function toQuery(filters: PostFilters): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return query ? `?${query}` : '';
}

export const postsApi = {
  list: (filters: PostFilters = {}) =>
    request<{ posts: Post[] }>(`/posts${toQuery(filters)}`).then((r) => r.posts),

  featured: () =>
    request<{ post: Post | null }>('/posts/featured').then((r) => r.post),

  mine: () => request<{ posts: Post[] }>('/posts/mine', { auth: true }).then((r) => r.posts),

  get: (id: string) => request<{ post: Post }>(`/posts/${id}`).then((r) => r.post),

  create: (form: FormData) =>
    request<{ post: Post }>('/posts', { method: 'POST', body: form, auth: true }).then(
      (r) => r.post
    ),

  update: (id: string, form: FormData) =>
    request<{ post: Post }>(`/posts/${id}`, { method: 'PUT', body: form, auth: true }).then(
      (r) => r.post
    ),

  remove: (id: string) =>
    request<{ message: string }>(`/posts/${id}`, { method: 'DELETE', auth: true }),
};

export const metaApi = {
  get: () => request<Meta>('/meta'),
};
