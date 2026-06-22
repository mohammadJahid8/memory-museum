import { useEffect, useState } from 'react';
import { postsApi } from '../api/posts';
import { ApiError } from '../api/client';
import { useDebounce } from '../hooks/useDebounce';
import { GalleryFilters } from '../components/posts/GalleryFilters';
import { FeaturedExhibit } from '../components/posts/FeaturedExhibit';
import { PostCard } from '../components/posts/PostCard';
import { ObjectModal } from '../components/posts/ObjectModal';
import { Spinner } from '../components/ui/Spinner';
import { Alert } from '../components/ui/Alert';
import { EmptyState } from '../components/ui/EmptyState';
import type { Post, PostFilters } from '../types';

export function GalleryPage() {
  const [filters, setFilters] = useState<PostFilters>({});
  const [posts, setPosts] = useState<Post[]>([]);
  const [featured, setFeatured] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState<Post | null>(null);

  const debouncedSearch = useDebounce(filters.search ?? '');
  const isFiltering = Boolean(
    filters.category || filters.mood || debouncedSearch,
  );

  useEffect(() => {
    postsApi
      .featured()
      .then(setFeatured)
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);

    postsApi
      .list({ ...filters, search: debouncedSearch })
      .then((data) => {
        if (cancelled) return;
        setPosts(data);
        setError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(
          err instanceof ApiError
            ? err.message
            : 'Could not load the collection.',
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // search comes from its debounced copy
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.category, filters.mood, debouncedSearch]);

  return (
    <div>
      <header className='border-b border-line bg-[linear-gradient(180deg,rgba(205,187,152,0.22),rgba(245,239,226,0)_70%)] pb-12 pt-18 max-[560px]:pb-8 max-[560px]:pt-12'>
        <div className='container'>
          <span className='eyebrow'>
            A collective archive of small, missing things
          </span>
          <h1 className='mb-[0.9rem] mt-2  text-[clamp(2.4rem,5vw,3.8rem)]'>
            The Lost &amp; Found Memory Museum
          </h1>
          <p className='text-[1.15rem] leading-[1.7] text-muted'>
            Every object here was lost or found by someone, and carried a memory
            with it. Wander the collection, or add the story of something that
            passed through your own hands.
          </p>
        </div>
      </header>

      <div className='container flex flex-col gap-8 py-12'>
        {featured && !isFiltering && (
          <FeaturedExhibit post={featured} onOpen={setActive} />
        )}

        <div className='flex flex-col gap-4'>
          <h2 className='text-[1.7rem]'>
            {isFiltering ? 'Search results' : 'The collection'}
          </h2>
          <GalleryFilters filters={filters} onChange={setFilters} />
        </div>

        {error && <Alert>{error}</Alert>}

        {loading ? (
          <Spinner label='Opening the collection…' />
        ) : posts.length === 0 ? (
          <EmptyState
            title='Nothing here, for now'
            message={
              isFiltering
                ? 'No objects match these filters. Try a broader search or clear the filters.'
                : 'The collection is empty. Be the first to contribute an object.'
            }
          />
        ) : (
          <div className='grid grid-cols-3 gap-6 max-[920px]:grid-cols-2 max-[560px]:grid-cols-1'>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onOpen={setActive} />
            ))}
          </div>
        )}
      </div>

      {active && <ObjectModal post={active} onClose={() => setActive(null)} />}
    </div>
  );
}
