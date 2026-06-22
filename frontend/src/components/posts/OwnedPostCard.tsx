import { Link } from 'react-router-dom';
import { StatusTag } from '../ui/StatusTag';
import { Button, buttonClasses } from '../ui/Button';
import { catalogueNumber } from '../../lib/catalogue';
import type { Post } from '../../types';

interface OwnedPostCardProps {
  post: Post;
  onDelete: (post: Post) => void;
}

export function OwnedPostCard({ post, onDelete }: OwnedPostCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-4 shadow-soft">
      <div className="flex gap-4">
        <img
          className="size-21 shrink-0 rounded-lg border border-line bg-paper-deep object-cover"
          src={post.coverImage}
          alt={post.title}
          loading="lazy"
        />
        <div className="flex min-w-0 flex-col gap-[0.3rem]">
          <span className="text-[0.68rem] uppercase tracking-[0.16em] text-muted-soft">
            {catalogueNumber(post.id)}
          </span>
          <h3 className="text-[1.25rem] leading-[1.15]">{post.title}</h3>
          <div className="flex flex-wrap items-center gap-[0.6rem] text-[0.85rem] text-taupe">
            <StatusTag status={post.status} />
            <span>
              {post.category} · {post.mood}
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-3 border-t border-line pt-4">
        <Link to={`/posts/${post.id}/edit`} className={buttonClasses('secondary', 'sm')}>
          Edit
        </Link>
        <Button variant="danger" size="sm" onClick={() => onDelete(post)}>
          Delete
        </Button>
      </div>
    </article>
  );
}
