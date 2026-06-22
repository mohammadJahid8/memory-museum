import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postsApi } from '../api/posts';
import { ApiError } from '../api/client';
import { monthYear } from '../lib/format';
import { OwnedPostCard } from '../components/posts/OwnedPostCard';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Spinner } from '../components/ui/Spinner';
import { Alert } from '../components/ui/Alert';
import { EmptyState } from '../components/ui/EmptyState';
import { buttonClasses } from '../components/ui/Button';
import type { Post } from '../types';

export function ProfilePage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [toDelete, setToDelete] = useState<Post | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    postsApi
      .mine()
      .then(setPosts)
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : 'Could not load your posts.')
      )
      .finally(() => setLoading(false));
  }, []);

  async function confirmDelete() {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await postsApi.remove(toDelete.id);
      setPosts((prev) => prev.filter((p) => p.id !== toDelete.id));
      setToDelete(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not delete that post.');
    } finally {
      setDeleting(false);
    }
  }

  if (!user) return null;

  const initials = user.displayName.slice(0, 2).toUpperCase();

  return (
    <div className="container flex flex-col gap-6 py-12">
      <section className="flex items-center gap-6 rounded-2xl border border-line bg-card px-8 py-6 shadow-soft max-[760px]:flex-col max-[760px]:items-center max-[760px]:text-center">
        <span
          className="flex size-18 shrink-0 items-center justify-center rounded-full bg-green font-display text-[1.5rem] text-[#f4ede0]"
          aria-hidden="true"
        >
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-[2rem]">{user.displayName}</h1>
          <p className="mt-[0.2rem] text-[0.95rem] text-muted">
            {user.email}
            <span className="mx-2 text-muted-soft">·</span>
            Member since {monthYear(user.createdAt)}
          </p>
        </div>
        <Link
          to="/posts/new"
          className={buttonClasses('accent', 'md', false, 'max-[760px]:w-full')}
        >
          New post
        </Link>
      </section>

      <div className="mt-3 flex items-baseline justify-between">
        <h2 className="text-[1.6rem]">My posts</h2>
        {posts.length > 0 && (
          <span className="text-[0.85rem] uppercase tracking-[0.04em] text-muted-soft">
            {posts.length} {posts.length === 1 ? 'object' : 'objects'}
          </span>
        )}
      </div>

      {error && <Alert>{error}</Alert>}

      {loading ? (
        <Spinner label="Gathering your objects…" />
      ) : posts.length === 0 ? (
        <EmptyState
          title="You haven't posted yet"
          message="Everything you contribute will be gathered here, ready to edit or remove whenever you like."
          action={
            <Link to="/posts/new" className={buttonClasses('accent')}>
              Add your first object
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-6 max-[760px]:grid-cols-1">
          {posts.map((post) => (
            <OwnedPostCard key={post.id} post={post} onDelete={setToDelete} />
          ))}
        </div>
      )}

      {toDelete && (
        <ConfirmDialog
          title={`Remove “${toDelete.title}”?`}
          message="This permanently removes the object and its story from the collection. This cannot be undone."
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}
