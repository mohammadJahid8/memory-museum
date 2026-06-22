import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

const TONES = {
  error: 'bg-[rgba(154,87,66,0.1)] border-[rgba(154,87,66,0.3)] text-rust-deep',
  info: 'bg-[rgba(59,71,66,0.08)] border-[rgba(59,71,66,0.2)] text-green-deep',
} as const;

export function Alert({
  tone = 'error',
  children,
}: {
  tone?: keyof typeof TONES;
  children: ReactNode;
}) {
  return (
    <div
      className={cn('rounded-lg border px-4 py-3 text-[0.92rem]', TONES[tone])}
      role="alert"
    >
      {children}
    </div>
  );
}
