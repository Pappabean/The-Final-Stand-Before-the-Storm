import { ExternalLink, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BIBLE_BOOKS } from '../data/bibleCanon';
import { CrossReferenceTarget, RevelationVerseCrossRef } from '../data/revelationCrossRefs';
import { ImportedBibleBooks } from '../utils/localBibleStore';

interface CrossReferenceListProps {
  crossRefs: RevelationVerseCrossRef[];
  bible: ImportedBibleBooks | null;
  heading?: string;
  onOpenImport: () => void;
}

const BOOK_TESTAMENT_MAP = new Map<string, 'Old Testament' | 'New Testament'>(
  BIBLE_BOOKS.map((b) => [b.id, b.testament])
);

export function CrossReferenceList({
  crossRefs,
  bible,
  heading = 'Cross-References Elsewhere in Scripture',
  onOpenImport,
}: CrossReferenceListProps) {
  const [selected, setSelected] = useState<{
    refId: string;
    target: CrossReferenceTarget;
  } | null>(null);
  const [showContext, setShowContext] = useState(false);
  const [testamentFilter, setTestamentFilter] = useState<'all' | 'OT' | 'NT'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const totalLinks = useMemo(
    () => crossRefs.reduce((sum, item) => sum + item.targets.length, 0),
    [crossRefs]
  );

  const filteredRefs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return crossRefs
      .map((item) => {
        const filteredTargets = item.targets.filter((t) => {
          const testament = BOOK_TESTAMENT_MAP.get(t.bookId);
          if (testamentFilter === 'OT' && testament !== 'Old Testament') return false;
          if (testamentFilter === 'NT' && testament !== 'New Testament') return false;
          if (!q) return true;
          return (
            t.label.toLowerCase().includes(q) ||
            t.bookName.toLowerCase().includes(q) ||
            t.connectionNote.toLowerCase().includes(q) ||
            item.revelationRef.toLowerCase().includes(q) ||
            item.phrase.toLowerCase().includes(q)
          );
        });
        return { ...item, targets: filteredTargets };
      })
      .filter((item) => item.targets.length > 0);
  }, [crossRefs, testamentFilter, searchQuery]);

  if (crossRefs.length === 0) return null;

  function renderVerseLookup(target: CrossReferenceTarget) {
    const bookChapters = bible?.books?.[target.bookId];
    const chapterVerses = bookChapters?.[target.chapter - 1];

    if (!chapterVerses) {
      return (
        <div className="space-y-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
          <p>
            Loading full LSV Scripture text for {target.label}. You can also import a custom local Bible JSON anytime.
          </p>
          <button
            type="button"
            onClick={onOpenImport}
            className="font-medium underline underline-offset-4 cursor-pointer"
            style={{ color: 'var(--accent-primary)' }}
          >
            Open Import Text
          </button>
        </div>
      );
    }

    const fromVerse = showContext ? Math.max(1, target.startVerse - 2) : target.startVerse;
    const toVerse = showContext
      ? Math.min(chapterVerses.length, target.endVerse + 2)
      : target.endVerse;

    const rows: { verse: number; text: string; isPrimary: boolean }[] = [];
    for (let v = fromVerse; v <= toVerse; v++) {
      const text = chapterVerses[v - 1];
      if (text) {
        rows.push({
          verse: v,
          text,
          isPrimary: v >= target.startVerse && v <= target.endVerse,
        });
      }
    }

    return (
      <div className="font-serif-book text-[15px] leading-relaxed space-y-2">
        <p>
          {rows.map((row, idx) => (
            <span
              key={row.verse}
              style={{
                color: row.isPrimary ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              <sup
                className="font-sans-ui mr-1 text-[0.7em] font-semibold tabular-nums select-none"
                style={{ color: 'var(--text-muted)' }}
              >
                {row.verse}
              </sup>
              <span>{row.text}</span>
              {idx < rows.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    );
  }

  return (
    <div
      className="mt-5 pt-4 border-t space-y-3"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
          {heading}
        </span>
        <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
          {totalLinks} clickable Scripture links · Click any reference
        </span>
      </div>

      {crossRefs.length > 5 && (
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-lg border p-0.5"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {(['all', 'OT', 'NT'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setTestamentFilter(tab)}
                className="min-h-[32px] rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  backgroundColor:
                    testamentFilter === tab ? 'var(--bg-surface)' : 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                {tab === 'all' ? 'All' : tab === 'OT' ? 'Old Testament' : 'New Testament'}
              </button>
            ))}
          </div>

          <div className="relative flex-1 min-w-[160px] max-w-xs">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter book, verse, or theme..."
              aria-label="Filter cross-references"
              className="min-h-[34px] w-full rounded-lg border pl-8 pr-2.5 py-1 text-xs"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {filteredRefs.length === 0 ? (
          <p className="text-xs py-2" style={{ color: 'var(--text-muted)' }}>
            No matching Scripture references for this filter.
          </p>
        ) : (
          filteredRefs.map((item) => {
            const refId = `${item.unitId}-${item.revelationRef}`;
            const isThisGroupSelected = selected?.refId === refId;

            return (
              <div key={refId} className="space-y-2">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs leading-relaxed">
                  <span
                    className="font-semibold tabular-nums shrink-0"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.revelationRef}
                  </span>
                  <span className="italic" style={{ color: 'var(--text-muted)' }}>
                    {item.phrase}
                  </span>
                  <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
                    →
                  </span>
                  <div className="inline-flex flex-wrap items-center gap-1.5">
                    {item.targets.map((target) => {
                      const active =
                        isThisGroupSelected && selected?.target.label === target.label;
                      return (
                        <button
                          key={target.label}
                          type="button"
                          onClick={() => {
                            if (active) {
                              setSelected(null);
                            } else {
                              setSelected({ refId, target });
                              setShowContext(false);
                            }
                          }}
                          aria-expanded={active}
                          className="inline-flex min-h-[32px] items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium underline underline-offset-2 whitespace-nowrap transition-colors cursor-pointer"
                          style={{
                            backgroundColor: active
                              ? 'var(--accent-primary)'
                              : 'var(--bg-elevated)',
                            borderColor: active
                              ? 'var(--accent-primary)'
                              : 'var(--border-hairline)',
                            color: active
                              ? 'var(--accent-text-on-solid)'
                              : 'var(--accent-primary)',
                          }}
                        >
                          <span>{target.label}</span>
                          <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isThisGroupSelected && selected && (
                  <div
                    role="region"
                    aria-label={`Referenced passage ${selected.target.label}`}
                    className="rounded-lg border p-4 space-y-2.5"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className="font-semibold"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          {selected.target.label}
                        </span>
                        <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
                          ·
                        </span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          {bible ? bible.translation : 'Loading LSV...'}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {bible?.books?.[selected.target.bookId] && (
                          <button
                            type="button"
                            onClick={() => setShowContext((prev) => !prev)}
                            className="text-xs font-medium underline underline-offset-4 cursor-pointer whitespace-nowrap"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {showContext ? 'Hide context' : 'Surrounding verses'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelected(null)}
                          aria-label={`Close ${selected.target.label}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded cursor-pointer"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {renderVerseLookup(selected.target)}

                    <p
                      className="pt-2 border-t text-xs leading-relaxed"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        Intertextual Link:{' '}
                      </span>
                      {selected.target.connectionNote}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
