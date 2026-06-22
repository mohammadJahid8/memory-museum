import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';

function useFilePreview(file: File | null): string | null {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);
  // guard against a stale url after the file is cleared
  return file ? url : null;
}

const CAPTION = 'mb-[0.45rem] block text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-taupe';

interface CoverInputProps {
  existingUrl: string | null;
  file: File | null;
  onSelect: (file: File | null) => void;
  error?: string;
}

export function CoverInput({ existingUrl, file, onSelect, error }: CoverInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const filePreview = useFilePreview(file);
  const preview = filePreview ?? existingUrl;

  return (
    <div>
      <span className={CAPTION}>
        Cover image{' '}
        <span className="font-medium normal-case tracking-normal text-rust">required</span>
      </span>
      <button
        type="button"
        className={cn(
          'group relative flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-lg border-[1.5px] bg-card p-0 transition-[border-color,background] duration-[0.16s] hover:border-rust',
          error ? 'border-solid border-rust' : 'border-dashed border-line-strong'
        )}
        onClick={() => inputRef.current?.click()}
      >
        {preview ? (
          <>
            <img src={preview} alt="Cover preview" className="h-full w-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-[rgba(44,39,34,0.62)] p-[0.4rem] text-[0.8rem] text-[#f4ede0] opacity-0 transition-opacity duration-[0.16s] group-hover:opacity-100">
              Click to replace
            </span>
          </>
        ) : (
          <span className="flex flex-col gap-[0.35rem] p-6 text-center text-muted">
            <strong className="font-display text-[1.1rem] font-medium text-ink">
              Add a cover image
            </strong>
            <small className="text-[0.85rem]">
              This is the first thing visitors see. Uploaded to Cloudinary.
            </small>
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => onSelect(e.target.files?.[0] ?? null)}
      />
      {error && (
        <span className="mt-[0.4rem] block text-[0.82rem] text-rust-deep" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

interface ExtraImagesInputProps {
  existing: string[];
  onRemoveExisting: (url: string) => void;
  files: File[];
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (index: number) => void;
  max: number;
}

export function ExtraImagesInput({
  existing,
  onRemoveExisting,
  files,
  onAddFiles,
  onRemoveFile,
  max,
}: ExtraImagesInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const total = existing.length + files.length;
  const canAdd = total < max;

  return (
    <div>
      <span className={CAPTION}>Extra images (optional)</span>
      <div className="grid grid-cols-3 gap-[0.6rem]">
        {existing.map((url) => (
          <ThumbTile key={url} src={url} onRemove={() => onRemoveExisting(url)} />
        ))}
        {files.map((file, i) => (
          <NewThumbTile key={`${file.name}-${i}`} file={file} onRemove={() => onRemoveFile(i)} />
        ))}

        {canAdd && (
          <button
            type="button"
            className="flex aspect-square flex-col items-center justify-center gap-[0.2rem] rounded border-[1.5px] border-dashed border-line-strong bg-card text-taupe hover:border-rust hover:text-rust"
            onClick={() => inputRef.current?.click()}
          >
            <span className="text-[1.5rem] leading-none">+</span>
            <small className="text-[0.72rem]">Add image</small>
          </button>
        )}
      </div>
      <span className="mt-[0.45rem] block text-[0.82rem] text-muted">
        Up to {max} extra images, {max - total} remaining.
      </span>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          const picked = Array.from(e.target.files ?? []);
          const room = max - total;
          onAddFiles(picked.slice(0, room));
          e.target.value = '';
        }}
      />
    </div>
  );
}

function ThumbTile({ src, onRemove }: { src: string; onRemove: () => void }) {
  return (
    <div className="relative aspect-square overflow-hidden rounded border border-line bg-paper-deep">
      <img src={src} alt="Extra" className="h-full w-full object-cover" />
      <button
        type="button"
        className="absolute right-[0.3rem] top-[0.3rem] flex size-6 items-center justify-center rounded-full border-none bg-[rgba(44,39,34,0.7)] text-[1.1rem] leading-none text-white hover:bg-rust-deep"
        onClick={onRemove}
        aria-label="Remove image"
      >
        ×
      </button>
    </div>
  );
}

function NewThumbTile({ file, onRemove }: { file: File; onRemove: () => void }) {
  const preview = useFilePreview(file);
  return <ThumbTile src={preview ?? ''} onRemove={onRemove} />;
}
