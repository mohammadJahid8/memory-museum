import type { ReactNode } from 'react';

interface PostEditorShellProps {
  eyebrow: string;
  title: string;
  lede: string;
  children: ReactNode;
}

export function PostEditorShell({ eyebrow, title, lede, children }: PostEditorShellProps) {
  return (
    <div className="mx-auto flex w-full max-w-245 flex-col gap-6 px-6 py-12 max-[640px]:px-4">
      <header className="flex flex-col gap-[0.4rem]">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="text-[clamp(2rem,4vw,2.8rem)]">{title}</h1>
        <p className="max-w-[54ch] text-[1.1rem] text-muted">{lede}</p>
      </header>
      <div className="rounded-2xl border border-line bg-card p-8 shadow-soft max-[560px]:p-6">
        {children}
      </div>
    </div>
  );
}
