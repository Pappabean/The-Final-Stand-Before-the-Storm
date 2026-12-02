import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TWENTY_PRINCIPLES } from '../data/principles';
import { PrincipleCategory } from '../types/reader';

const CATEGORIES: ('All' | PrincipleCategory)[] = [
  'All',
  'Historical & Cultural World',
  'Literary & Linguistic Craft',
  'Canonical & Covenantal Story',
  'Application & Textual Integrity',
];

export function PrinciplesView() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PrincipleCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TWENTY_PRINCIPLES.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.detail.toLowerCase().includes(q) ||
        String(p.id).includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-8">
      <div
        className="pb-5 border-b space-y-4"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div>
          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            Hermeneutical Foundation
          </span>
          <h1
            className="mt-1.5 font-serif-book text-2xl sm:text-3xl font-semibold tracking-tight text-balance"
            style={{ color: 'var(--text-primary)' }}
          >
            The 20 Principles for Interpreting Scripture
          </h1>
          <p
            className="mt-2 max-w-2xl text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Every reading inside NRSVue Reader is shaped by these twenty interpretive principles—reading passages within their ancient world, literary genre, continuous prose flow, covenant story, and manuscript evidence.
          </p>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                    color: active ? 'var(--accent-text-on-solid)' : 'var(--text-secondary)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64 shrink-0">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter principles..."
              aria-label="Filter principles"
              className="min-h-[40px] w-full rounded-lg border pl-9 pr-3 py-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Principles List */}
      {filtered.length === 0 ? (
        <div
          className="rounded-xl border p-8 text-center text-sm"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-secondary)',
          }}
        >
          No principles matched your search filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((principle) => (
            <article
              key={principle.id}
              className="rounded-xl border p-6 transition-colors duration-150"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div
                className="flex items-center justify-between gap-2 text-xs mb-2"
                style={{ color: 'var(--text-muted)' }}
              >
                <span className="font-semibold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  Principle {String(principle.id).padStart(2, '0')}
                </span>
                <span>{principle.category}</span>
              </div>

              <h2
                className="font-serif-book text-lg font-semibold leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {principle.title}
              </h2>

              <p
                className="mt-2.5 text-sm font-medium leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                {principle.summary}
              </p>

              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {principle.detail}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
