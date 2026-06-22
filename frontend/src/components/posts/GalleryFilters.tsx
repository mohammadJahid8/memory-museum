import { useMeta } from '../../hooks/useMeta';
import { capitalize } from '../../lib/format';
import type { PostFilters } from '../../types';

interface GalleryFiltersProps {
  filters: PostFilters;
  onChange: (next: PostFilters) => void;
}

const SELECT =
  'select-caret cursor-pointer rounded-full border border-line-strong bg-paper py-2 pl-4 ' +
  'text-[0.9rem] text-ink focus:border-rust focus:outline-none max-[760px]:flex-1';

export function GalleryFilters({ filters, onChange }: GalleryFiltersProps) {
  const meta = useMeta();
  const hasFilters = Boolean(filters.category || filters.mood || filters.search);

  const set = (key: keyof PostFilters, value: string) =>
    onChange({ ...filters, [key]: value || undefined });

  return (
    <div className="flex items-center justify-between gap-4 rounded-full border border-line bg-card px-[0.8rem] py-[0.7rem] shadow-soft max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-[0.6rem] max-[760px]:rounded-2xl max-[760px]:p-[0.8rem]">
      <div className="flex flex-1 items-center gap-[0.6rem] pl-[0.7rem] text-muted-soft">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4.5 shrink-0">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <input
          type="search"
          className="flex-1 border-none bg-transparent text-base text-ink placeholder:text-muted-soft focus:outline-none"
          placeholder="Search titles, places, stories, tags…"
          value={filters.search ?? ''}
          onChange={(e) => set('search', e.target.value)}
          aria-label="Search the collection"
        />
      </div>

      <div className="flex items-center gap-2 max-[760px]:justify-between">
        <select
          className={SELECT}
          value={filters.category ?? ''}
          onChange={(e) => set('category', e.target.value)}
          aria-label="Filter by category"
        >
          <option value="">All categories</option>
          {meta.categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          className={SELECT}
          value={filters.mood ?? ''}
          onChange={(e) => set('mood', e.target.value)}
          aria-label="Filter by mood"
        >
          <option value="">All moods</option>
          {meta.moods.map((m) => (
            <option key={m} value={m}>
              {capitalize(m)}
            </option>
          ))}
        </select>

        {hasFilters && (
          <button
            type="button"
            className="border-none bg-none px-[0.6rem] py-2 text-[0.88rem] font-semibold text-rust hover:text-rust-deep"
            onClick={() => onChange({})}
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
