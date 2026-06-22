import { StatusTag } from '../ui/StatusTag';
import { Button } from '../ui/Button';
import { catalogueNumber } from '../../lib/catalogue';
import { teaser } from '../../lib/format';
import type { Post } from '../../types';

interface FeaturedExhibitProps {
  post: Post;
  onOpen: (post: Post) => void;
}

export function FeaturedExhibit({ post, onOpen }: FeaturedExhibitProps) {
  return (
    <section
      className='grid grid-cols-[1.05fr_1fr] overflow-hidden rounded-2xl border border-line bg-card shadow max-[860px]:grid-cols-1'
      aria-label='Featured exhibit'
    >
      <div className='min-h-90 bg-paper-deep max-[860px]:min-h-65'>
        <img
          src={post.coverImage}
          alt={post.title}
          className='h-full w-full object-cover'
        />
      </div>

      <div className='flex flex-col justify-center gap-[0.9rem] px-8 py-12 max-[860px]:px-6 max-[860px]:py-8'>
        <span className='eyebrow'>
          Featured exhibit · {catalogueNumber(post.id)}
        </span>
        <h2 className='text-[2.6rem] leading-[1.05] max-[860px]:text-[2rem]'>
          {post.title}
        </h2>
        <div className='flex items-center gap-[0.9rem] text-[0.95rem] text-taupe'>
          <StatusTag status={post.status} />
          <span>
            {post.category} · {post.mood}
          </span>
        </div>
        <p className='max-w-[46ch] text-[1.08rem] leading-[1.7] text-muted'>
          {teaser(post.story, 240)}
        </p>
        <Button
          variant='accent'
          className='mt-[0.4rem] self-start'
          onClick={() => onOpen(post)}
        >
          Read this object
        </Button>
      </div>
    </section>
  );
}
