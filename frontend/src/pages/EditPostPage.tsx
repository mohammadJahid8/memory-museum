import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { postsApi } from '../api/posts';
import { ApiError } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { PostEditorShell } from '../components/posts/PostEditorShell';
import { PostForm } from '../components/posts/PostForm';
import { Spinner } from '../components/ui/Spinner';
import { Alert } from '../components/ui/Alert';
import type { Post } from '../types';

export function EditPostPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    postsApi
      .get(id)
      .then(setPost)
      .catch((err) =>
        setError(err instanceof ApiError ? err.message : 'Could not load that post.')
      )
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner label="Opening the object…" />;

  if (error || !post) {
    return (
      <div className="container" style={{ paddingBlock: '3rem' }}>
        <Alert>{error ?? 'That object could not be found.'}</Alert>
      </div>
    );
  }

  // server also blocks this; don't show a form they can't submit
  if (user?.id !== post.author.id) {
    return (
      <div className="container" style={{ paddingBlock: '3rem' }}>
        <Alert>You can only edit your own posts.</Alert>
      </div>
    );
  }

  return (
    <PostEditorShell
      eyebrow="Editing"
      title="Edit this object"
      lede="Update the details or images. Leave the cover as it is to keep the current one."
    >
      <PostForm
        initialPost={post}
        submit={(form) => postsApi.update(post.id, form)}
        onSuccess={() => navigate('/profile')}
        onCancel={() => navigate('/profile')}
        submitLabel="Save changes"
      />
    </PostEditorShell>
  );
}
