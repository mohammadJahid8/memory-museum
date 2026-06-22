import { cn } from '../../lib/cn';
import type { PostStatus } from '../../types';

export function StatusTag({ status, className }: { status: PostStatus; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-[0.4rem] rounded-full border border-line-strong bg-paper px-[0.6rem] py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-taupe',
        className
      )}
    >
      <span
        className={cn('h-[7px] w-[7px] rounded-full', status === 'lost' ? 'bg-rust' : 'bg-green')}
        aria-hidden="true"
      />
      {status === 'lost' ? 'Lost' : 'Found'}
    </span>
  );
}
