import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Modal } from '../ui/Modal';
import { StatusTag } from '../ui/StatusTag';
import { useAuth } from '../../context/AuthContext';
import { catalogueNumber } from '../../lib/catalogue';
import { cn } from '../../lib/cn';
import type { Post } from '../../types';

interface ObjectModalProps {
  post: Post;
  onClose: () => void;
}

export function ObjectModal({ post, onClose }: ObjectModalProps) {
  const { user } = useAuth();
  const isOwner = user?.id === post.author.id;
  const gallery = [post.coverImage, ...post.images];
  const [active, setActive] = useState(0);

  return (
    <Modal onClose={onClose} labelledBy="object-title">
      <button
        type="button"
        className="absolute right-4 top-[0.8rem] z-[2] flex h-[38px] w-[38px] items-center justify-center rounded-full border border-line bg-card text-[1.5rem] leading-none text-taupe transition-[color,border-color] duration-[0.16s] hover:border-rust hover:text-rust"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>

      <div className="grid grid-cols-2 gap-8 p-8 max-[760px]:grid-cols-1 max-[760px]:gap-6 max-[760px]:p-6">
        <div className="flex flex-col gap-[0.7rem]">
          <div className="aspect-square overflow-hidden rounded-lg border border-line bg-paper-deep">
            <img src={gallery[active]} alt={post.title} className="h-full w-full object-cover" />
          </div>
          {gallery.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={cn(
                    'h-[58px] w-[58px] overflow-hidden rounded border bg-paper-deep p-0 transition-[opacity,border-color] duration-[0.16s]',
                    i === active ? 'border-rust opacity-100' : 'border-line opacity-70'
                  )}
                  onClick={() => setActive(i)}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-[0.9rem] pr-[1.6rem] max-[760px]:pr-0">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[0.72rem] uppercase tracking-[0.18em] text-muted-soft">
              {catalogueNumber(post.id)}
            </span>
            <StatusTag status={post.status} />
          </div>

          <h2 id="object-title" className="text-[2.1rem] leading-[1.08] max-[760px]:text-[1.7rem]">
            {post.title}
          </h2>

          <p className="text-[1.02rem] text-taupe">
            <span>Category: {post.category}</span>
            <span className="mx-2 text-muted-soft">|</span>
            <span>Mood: {post.mood}</span>
          </p>

          <dl className="my-[0.2rem] flex flex-col gap-[0.55rem] border-y border-line py-[0.9rem]">
            <div className="flex gap-[0.6rem] text-[0.92rem]">
              <dt className="w-[7.5rem] shrink-0 pt-[0.15rem] text-[0.74rem] uppercase tracking-[0.08em] text-muted-soft">
                {post.status === 'lost' ? 'Last seen' : 'Found at'}
              </dt>
              <dd className="m-0 text-ink">{post.location}</dd>
            </div>
            <div className="flex gap-[0.6rem] text-[0.92rem]">
              <dt className="w-[7.5rem] shrink-0 pt-[0.15rem] text-[0.74rem] uppercase tracking-[0.08em] text-muted-soft">
                Date {post.status === 'lost' ? 'lost' : 'found'}
              </dt>
              <dd className="m-0 text-ink">{post.dateFoundOrLost}</dd>
            </div>
            <div className="flex gap-[0.6rem] text-[0.92rem]">
              <dt className="w-[7.5rem] shrink-0 pt-[0.15rem] text-[0.74rem] uppercase tracking-[0.08em] text-muted-soft">
                Contributed by
              </dt>
              <dd className="m-0 text-ink">{post.author.displayName}</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-[0.4rem]">
            <span className="eyebrow">Memory note</span>
            <p className="text-[1.05rem] leading-[1.7] text-ink">{post.story}</p>
          </div>

          {post.tags.length > 0 && (
            <ul className="m-0 mt-[0.2rem] flex list-none flex-wrap gap-[0.45rem] p-0">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line bg-paper-deep px-[0.7rem] py-1 text-[0.78rem] text-taupe"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {isOwner && (
            <Link
              to={`/posts/${post.id}/edit`}
              className="mt-[0.4rem] self-start text-[0.92rem] font-semibold text-rust hover:text-rust-deep"
            >
              Edit this object →
            </Link>
          )}
        </div>
      </div>
    </Modal>
  );
}
