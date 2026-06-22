const columns = [
  {
    heading: 'About',
    text: 'A shared archive of small objects people have lost or found, kept alongside the memories tied to them. Anyone may wander the collection; members may add their own.',
  },
  {
    heading: 'Source notes',
    text: 'Each entry is contributed by a visitor and shown as written. Objects are described from memory, so dates and details are kept as the finder recalled them.',
  },
  {
    heading: 'A note on the exhibit',
    text: 'This museum is a work of collective fiction. The objects and stories are imagined contributions, gathered here for the pleasure of remembering.',
  },
];

export function Footer() {
  return (
    <footer className="mt-18 bg-green text-[#e9e2d4]">
      <div className="container grid grid-cols-3 gap-8 py-12 max-[760px]:grid-cols-1 max-[760px]:gap-6">
        {columns.map((col) => (
          <div key={col.heading}>
            <h3 className="mb-[0.6rem] text-[1.05rem] text-[#f4ede0]">{col.heading}</h3>
            <p className="text-[0.92rem] leading-[1.65] text-[rgba(233,226,212,0.82)]">
              {col.text}
            </p>
          </div>
        ))}
      </div>

      <div className="container flex justify-between gap-4 border-t border-[rgba(233,226,212,0.16)] py-4 text-[0.8rem] uppercase tracking-[0.06em] text-[rgba(233,226,212,0.6)] max-[760px]:flex-col max-[760px]:gap-[0.4rem]">
        <span>The Lost &amp; Found Memory Museum</span>
        <span>Catalogue of small, missing things</span>
      </div>
    </footer>
  );
}
