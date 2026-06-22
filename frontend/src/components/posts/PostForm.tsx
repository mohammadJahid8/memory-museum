import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { TextField, TextAreaField, SelectField } from '../form/fields';
import { CoverInput, ExtraImagesInput } from './ImageInputs';
import { Button } from '../ui/Button';
import { Alert } from '../ui/Alert';
import { useMeta } from '../../hooks/useMeta';
import { toOptions } from '../../lib/format';
import { ApiError } from '../../api/client';
import type { Post } from '../../types';

interface PostFormProps {
  initialPost?: Post;
  submit: (form: FormData) => Promise<Post>;
  onSuccess: (post: Post) => void;
  onCancel: () => void;
  submitLabel: string;
}

interface TextValues {
  title: string;
  status: string;
  category: string;
  mood: string;
  location: string;
  dateFoundOrLost: string;
  story: string;
  tags: string;
}

function initialValues(post?: Post): TextValues {
  return {
    title: post?.title ?? '',
    status: post?.status ?? '',
    category: post?.category ?? '',
    mood: post?.mood ?? '',
    location: post?.location ?? '',
    dateFoundOrLost: post?.dateFoundOrLost ?? '',
    story: post?.story ?? '',
    tags: post?.tags.join(', ') ?? '',
  };
}

export function PostForm({
  initialPost,
  submit,
  onSuccess,
  onCancel,
  submitLabel,
}: PostFormProps) {
  const meta = useMeta();
  const isEdit = Boolean(initialPost);

  const [values, setValues] = useState<TextValues>(() => initialValues(initialPost));
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [existingImages, setExistingImages] = useState<string[]>(initialPost?.images ?? []);
  const [newImages, setNewImages] = useState<File[]>([]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof TextValues) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setValues((prev) => ({ ...prev, [key]: e.target.value }));

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!values.title.trim()) next.title = 'A title is required.';
    if (!values.status) next.status = 'Choose lost or found.';
    if (!values.category) next.category = 'Choose a category.';
    if (!values.mood) next.mood = 'Choose a mood.';
    if (!values.location.trim()) next.location = 'Where was it lost or found?';
    if (!values.dateFoundOrLost.trim()) next.dateFoundOrLost = 'Add a date.';
    if (!values.story.trim()) next.story = 'Tell the story.';
    if (!coverFile && !initialPost?.coverImage) next.cover = 'A cover image is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    if (!validate()) return;

    const form = new FormData();
    form.append('title', values.title.trim());
    form.append('status', values.status);
    form.append('category', values.category);
    form.append('mood', values.mood);
    form.append('location', values.location.trim());
    form.append('dateFoundOrLost', values.dateFoundOrLost.trim());
    form.append('story', values.story.trim());
    form.append('tags', values.tags);
    if (coverFile) form.append('cover', coverFile);
    newImages.forEach((file) => form.append('images', file));
    if (isEdit) form.append('existingImages', JSON.stringify(existingImages));

    setSubmitting(true);
    try {
      const post = await submit(form);
      onSuccess(post);
    } catch (err) {
      if (err instanceof ApiError) {
        setFormError(err.message);
        const fieldErrors = err.fieldErrors;
        if (fieldErrors) setErrors((prev) => ({ ...prev, ...fieldErrors }));
      } else {
        setFormError('Something went wrong. Please try again.');
      }
      setSubmitting(false);
    }
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
      {formError && <Alert>{formError}</Alert>}

      <div className="grid grid-cols-[1.4fr_1fr] gap-8 max-[860px]:grid-cols-1">
        <div className="flex flex-col gap-4">
          <TextField
            label="Object title"
            required
            value={values.title}
            onChange={set('title')}
            error={errors.title}
            placeholder="The Red Umbrella"
            maxLength={120}
          />

          <div className="grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
            <SelectField
              label="Status"
              required
              value={values.status}
              onChange={set('status')}
              error={errors.status}
              placeholder="Lost or found"
              options={toOptions(meta.statuses)}
            />
            <SelectField
              label="Category"
              required
              value={values.category}
              onChange={set('category')}
              error={errors.category}
              placeholder="Choose a category"
              options={toOptions(meta.categories)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 max-[520px]:grid-cols-1">
            <SelectField
              label="Mood"
              required
              value={values.mood}
              onChange={set('mood')}
              error={errors.mood}
              placeholder="Choose a mood"
              options={toOptions(meta.moods)}
            />
            <TextField
              label="Date found or lost"
              required
              value={values.dateFoundOrLost}
              onChange={set('dateFoundOrLost')}
              error={errors.dateFoundOrLost}
              placeholder="14 July 2025"
            />
          </div>

          <TextField
            label="Location"
            required
            value={values.location}
            onChange={set('location')}
            error={errors.location}
            placeholder="Platform 4, Central Station"
          />

          <TextField
            label="Tags"
            value={values.tags}
            onChange={set('tags')}
            hint="Comma separated, e.g. rainy day, train platform, monsoon"
            placeholder="rainy day, train platform"
          />

          <TextAreaField
            label="The story"
            required
            value={values.story}
            onChange={set('story')}
            error={errors.story}
            placeholder="Where did you find it? What do you imagine its story is?"
            maxLength={5000}
          />
        </div>

        <aside className="flex flex-col gap-6 max-[860px]:-order-1">
          <CoverInput
            existingUrl={initialPost?.coverImage ?? null}
            file={coverFile}
            onSelect={(file) => {
              setCoverFile(file);
              setErrors((prev) => ({ ...prev, cover: '' }));
            }}
            error={errors.cover}
          />
          <ExtraImagesInput
            existing={existingImages}
            onRemoveExisting={(url) =>
              setExistingImages((prev) => prev.filter((u) => u !== url))
            }
            files={newImages}
            onAddFiles={(files) => setNewImages((prev) => [...prev, ...files])}
            onRemoveFile={(index) =>
              setNewImages((prev) => prev.filter((_, i) => i !== index))
            }
            max={meta.maxExtraImages}
          />
        </aside>
      </div>

      <div className="mt-2 flex gap-3 border-t border-line pt-6">
        <Button type="submit" variant="accent" disabled={submitting}>
          {submitting ? 'Saving…' : submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
