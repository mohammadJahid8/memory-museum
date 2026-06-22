import type { ReactNode } from 'react';

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="container flex justify-center py-18">
      <div className="flex w-full max-w-110 flex-col gap-2 rounded-2xl border border-line bg-card px-8 py-12 shadow-card [&_form]:flex [&_form]:flex-col [&_form]:gap-4">
        <span className="eyebrow">The Lost &amp; Found Memory Museum</span>
        <h1 className="mt-[0.4rem] text-[2rem]">{title}</h1>
        <p className="mb-4 text-muted">{subtitle}</p>
        {children}
        <p className="mt-6 text-center text-[0.92rem] text-muted [&_a]:font-semibold [&_a]:text-rust [&_a:hover]:text-rust-deep">
          {footer}
        </p>
      </div>
    </div>
  );
}
