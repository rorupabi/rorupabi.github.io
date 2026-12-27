import { useState } from 'react';

export const PAGE_SIZE = 8;

// Splits a list into pages of up to PAGE_SIZE items.
export const usePaged = (items) => {
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const current = Math.min(page, pages - 1);
  const start = current * PAGE_SIZE;
  return {
    slice: items.slice(start, start + PAGE_SIZE),
    page: current,
    pages,
    total: items.length,
    from: items.length ? start + 1 : 0,
    to: Math.min(start + PAGE_SIZE, items.length),
    setPage,
  };
};

const btn =
  'max-lg:min-h-11 max-lg:min-w-11 rounded border border-line px-3 py-1.5 font-mono text-xs transition-colors enabled:hover:border-faint enabled:hover:text-accent disabled:cursor-not-allowed disabled:opacity-40';

export const Pager = ({ p, label }) => (
  <nav aria-label={`${label} pages`} className="mt-5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-dim">
    <span>
      {p.from}–{p.to} of {p.total}
    </span>
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={btn} disabled={p.page === 0} onClick={() => p.setPage(p.page - 1)}>
        ← prev
      </button>
      {Array.from({ length: p.pages }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-current={i === p.page ? 'page' : undefined}
          onClick={() => p.setPage(i)}
          className={`${btn} ${i === p.page ? 'border-accent text-accent' : ''}`}
        >
          {i + 1}
        </button>
      ))}
      <button type="button" className={btn} disabled={p.page === p.pages - 1} onClick={() => p.setPage(p.page + 1)}>
        next →
      </button>
    </div>
  </nav>
);
