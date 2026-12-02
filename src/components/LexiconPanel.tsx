import { BookOpen, Languages } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LEXICON_TERMS } from '../data/lexiconTerms';
import { LexiconTerm } from '../types/reader';
import { ImportedBibleBooks } from '../utils/localBibleStore';

interface LexiconPanelProps {
  passageText: string;
  bible: ImportedBibleBooks | null;
  onOpenPrinciplesGuide?: () => void;
}

export function LexiconPanel({
  passageText,
  bible,
  onOpenPrinciplesGuide,
}: LexiconPanelProps) {
  const [showAll, setShowAll] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [openAnchorKey, setOpenAnchorKey] = useState<string | null>(null);

  const matchedTerms = useMemo(() => {
    const lower = passageText.toLowerCase();
    const hits = LEXICON_TERMS.filter((term) =>
      term.keywords.some((kw) => new RegExp(`\\b${kw}`, 'i').test(lower))
    );
    return hits.length > 0 ? hits : LEXICON_TERMS.slice(0, 4);
  }, [passageText]);

  const visibleTerms: LexiconTerm[] = showAll ? LEXICON_TERMS : matchedTerms;

  const activeTerm =
    LEXICON_TERMS.find((t) => t.id === selectedId) ?? visibleTerms[0] ?? LEXICON_TERMS[0];

  return (
    <section
      aria-label="Original language lexicon notes"
      className="rounded-xl border p-5 space-y-4"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
          <Languages className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <span>Original Language Word Studies (Principle 2)</span>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="text-xs underline underline-offset-4 cursor-pointer"
          style={{ color: 'var(--accent-primary)' }}
        >
          {showAll ? 'Matched in Passage' : `Browse All (${LEXICON_TERMS.length})`}
        </button>
      </div>

      {/* Term Selector Row */}
      <div className="flex flex-wrap gap-1.5">
        {visibleTerms.map((term) => {
          const active = activeTerm?.id === term.id;
          return (
            <button
              key={term.id}
              type="button"
              onClick={() => {
                setSelectedId(term.id);
                setOpenAnchorKey(null);
              }}
              className="min-h-[32px] rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                color: active ? 'var(--accent-text-on-solid)' : 'var(--text-primary)',
              }}
            >
              {term.transliteration} ({term.originalScript})
            </button>
          );
        })}
      </div>

      {/* Selected Term Detail */}
      {activeTerm && (
        <div
          className="rounded-lg border p-4 space-y-2.5 text-xs"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="font-serif-book text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              {activeTerm.originalScript} · {activeTerm.transliteration}
            </div>
            <span style={{ color: 'var(--text-muted)' }}>
              {activeTerm.language} · {activeTerm.gloss}
            </span>
          </div>

          <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Grammar &amp; Range:{' '}
            </span>
            {activeTerm.semanticNuance}
          </p>

          <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Translation Pitfall (Principle 19):{' '}
            </span>
            {activeTerm.translationPitfall}
          </p>

          <div
            className="pt-2 border-t flex flex-wrap items-center justify-between gap-2"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {activeTerm.anchors.map((anc) => {
                const key = `${activeTerm.id}-${anc.label}`;
                const open = openAnchorKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setOpenAnchorKey(open ? null : key)}
                    className="inline-flex min-h-[28px] items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: open ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                      borderColor: open ? 'var(--accent-primary)' : 'var(--border-hairline)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    <span>{anc.label}</span>
                  </button>
                );
              })}
            </div>

            {onOpenPrinciplesGuide && (
              <button
                type="button"
                onClick={onOpenPrinciplesGuide}
                className="text-[11px] underline underline-offset-4 cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                Principle 2 &amp; 19
              </button>
            )}
          </div>

          {openAnchorKey &&
            (() => {
              const target = activeTerm.anchors.find(
                (a) => `${activeTerm.id}-${a.label}` === openAnchorKey
              );
              if (!target) return null;
              const verses = bible?.books?.[target.bookId]?.[target.chapter - 1];
              const fromV = Math.max(1, target.verse - 1);
              const toV = verses ? Math.min(verses.length, target.verse + 1) : target.verse;
              return (
                <div
                  className="rounded border p-3 space-y-1 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {target.label} (with surrounding context · LSV)
                  </div>
                  {verses ? (
                    <p className="font-serif-book text-[14px] leading-relaxed">
                      {Array.from({ length: toV - fromV + 1 }, (_, i) => fromV + i).map((v) => (
                        <span
                          key={v}
                          style={{
                            color: v === target.verse ? 'var(--text-primary)' : 'var(--text-muted)',
                            fontWeight: v === target.verse ? 500 : 400,
                          }}
                        >
                          <sup className="font-sans-ui mr-1 text-[0.65em] tabular-nums">{v}</sup>
                          {verses[v - 1]}{' '}
                        </span>
                      ))}
                    </p>
                  ) : (
                    <p style={{ color: 'var(--text-muted)' }}>Loading LSV passage...</p>
                  )}
                </div>
              );
            })()}
        </div>
      )}
    </section>
  );
}
