import type { ReactNode } from 'react';

export function EmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-[0.6rem] rounded-2xl border border-dashed border-line-strong bg-card px-4 py-18 text-center text-muted">
      <span className="text-[2.4rem] leading-none text-beige" aria-hidden="true">
        ⌖
      </span>
      <h3 className="text-[1.5rem] text-ink">{title}</h3>
      <p className="max-w-[42ch] leading-[1.6]">{message}</p>
      {action && <div className="mt-[0.6rem]">{action}</div>}
    </div>
  );
}
