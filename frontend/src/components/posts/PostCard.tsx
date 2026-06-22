import { StatusTag } from '../ui/StatusTag';
import { catalogueNumber } from '../../lib/catalogue';
import { teaser } from '../../lib/format';
import type { Post } from '../../types';

interface PostCardProps {
  post: Post;
  onOpen: (post: Post) => void;
}

export function PostCard({ post, onOpen }: PostCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-card shadow-soft transition-[transform,box-shadow,border-color] duration-[0.18s] hover:-translate-y-[3px] hover:border-line-strong hover:shadow-card">
      <button
        type="button"
        className="flex h-full w-full flex-col p-0 text-left"
        onClick={() => onOpen(post)}
      >
        <div className="relative aspect-4/3 overflow-hidden bg-paper-deep">
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[0.4s] group-hover:scale-[1.04]"
          />
          <span className="absolute left-[0.7rem] top-[0.7rem]">
            <StatusTag status={post.status} className="bg-[rgba(251,247,239,0.92)]! backdrop-blur-[2px]" />
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-[0.35rem] px-[1.2rem] pb-[0.4rem] pt-[1.1rem]">
          <span className="text-[0.7rem] uppercase tracking-[0.18em] text-muted-soft">
            {catalogueNumber(post.id)}
          </span>
          <h3 className="text-[1.3rem] leading-[1.18]">{post.title}</h3>
          <p className="text-[0.85rem] tracking-[0.02em] text-taupe">
            {post.category} <span className="mx-[0.2rem] text-muted-soft">·</span> {post.mood}
          </p>
          <p className="mt-[0.2rem] text-[0.95rem] leading-[1.55] text-muted">
            {teaser(post.story, 120)}
          </p>
        </div>

        <span className="inline-block px-[1.2rem] pb-[1.2rem] pt-4 text-[0.85rem] font-semibold tracking-[0.03em] text-rust group-hover:text-rust-deep">
          View object →
        </span>
      </button>
    </article>
  );
}
