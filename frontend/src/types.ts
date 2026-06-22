export type PostStatus = 'lost' | 'found';

export interface Author {
  id: string;
  displayName: string;
}

export interface Post {
  id: string;
  title: string;
  status: PostStatus;
  category: string;
  mood: string;
  location: string;
  dateFoundOrLost: string;
  story: string;
  tags: string[];
  coverImage: string;
  images: string[];
  author: Author;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  displayName: string;
  email: string;
  createdAt: string;
}

export interface Meta {
  categories: string[];
  moods: string[];
  statuses: PostStatus[];
  maxExtraImages: number;
}

export interface AuthResult {
  user: User;
  token: string;
}

export interface PostFilters {
  category?: string;
  mood?: string;
  status?: string;
  search?: string;
}
