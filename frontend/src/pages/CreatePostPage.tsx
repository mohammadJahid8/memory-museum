import { useNavigate } from 'react-router-dom';
import { postsApi } from '../api/posts';
import { PostEditorShell } from '../components/posts/PostEditorShell';
import { PostForm } from '../components/posts/PostForm';

export function CreatePostPage() {
  const navigate = useNavigate();

  return (
    <PostEditorShell
      eyebrow="Add to the collection"
      title="Tell the story of a lost or found object"
      lede="Describe the object, where it surfaced, and the memory it carries. A cover image is required; extra images are optional."
    >
      <PostForm
        submit={postsApi.create}
        onSuccess={() => navigate('/profile')}
        onCancel={() => navigate(-1)}
        submitLabel="Publish post"
      />
    </PostEditorShell>
  );
}
