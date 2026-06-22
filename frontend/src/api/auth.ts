import { request } from './client';
import type { AuthResult, User } from '../types';

export const authApi = {
  register: (data: { displayName: string; email: string; password: string }) =>
    request<AuthResult>('/auth/register', { method: 'POST', body: data }),

  login: (data: { email: string; password: string }) =>
    request<AuthResult>('/auth/login', { method: 'POST', body: data }),

  logout: () => request<{ message: string }>('/auth/logout', { method: 'POST' }),

  me: () => request<{ user: User }>('/auth/me', { auth: true }),
};
