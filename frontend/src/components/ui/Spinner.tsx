export function Spinner({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-[0.9rem] py-12 text-muted" role="status">
      <span
        className="h-7.5 w-7.5 animate-spin rounded-full border-2 border-line-strong border-t-rust [animation-duration:0.8s] motion-reduce:[animation-duration:2.5s]"
        aria-hidden="true"
      />
      <span className="text-[0.85rem] tracking-[0.04em]">{label}</span>
    </div>
  );
}
