import { BookOpen, X } from 'lucide-react';
import { useState } from 'react';
import { TWENTY_PRINCIPLES } from '../../data/principles';
import { ApologeticsScriptureAnchor } from '../../types/reader';
import { ImportedBibleBooks } from '../../utils/localBibleStore';

interface ContextualScriptureBoxProps {
  anchor: ApologeticsScriptureAnchor;
  bible: ImportedBibleBooks | null;
  onClose?: () => void;
  onOpenPrinciplesGuide?: () => void;
}

export function ContextualScriptureBox({
  anchor,
  bible,
  onClose,
  onOpenPrinciplesGuide,
}: ContextualScriptureBoxProps) {
  // Default to surrounding context ON so verses are never detached from literary setting
  const [contextRadius, setContextRadius] = useState<number>(3);
  const [fullChapter, setFullChapter] = useState<boolean>(false);

  const chapterVerses = bible?.books?.[anchor.bookId]?.[anchor.chapter - 1];

  const rows = (() => {
    if (!chapterVerses) return [];
    const fromV = fullChapter ? 1 : Math.max(1, anchor.startVerse - contextRadius);
    const toV = fullChapter
      ? chapterVerses.length
      : Math.min(chapterVerses.length, anchor.endVerse + contextRadius);
    const list: { verse: number; text: string; isPrimary: boolean }[] = [];
    for (let v = fromV; v <= toV; v++) {
      const text = chapterVerses[v - 1];
      if (text) {
        list.push({
          verse: v,
          text,
          isPrimary: v >= anchor.startVerse && v <= anchor.endVerse,
        });
      }
    }
    return list;
  })();

  const principles = anchor.principleIds
    .map((id) => TWENTY_PRINCIPLES.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div
      role="region"
      aria-label={`Contextual Scripture passage ${anchor.label}`}
      className="rounded-lg border p-4 sm:p-5 space-y-3"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <BookOpen className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
            {anchor.label}
          </span>
          <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
            ·
          </span>
          <span style={{ color: 'var(--text-muted)' }}>
            {bible ? bible.translation : 'Loading LSV...'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {chapterVerses && (
            <div
              className="inline-flex rounded-md border p-0.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setFullChapter(false);
                  setContextRadius(0);
                }}
                className="min-h-[28px] rounded px-2 py-0.5 text-[11px] font-medium whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor:
                    !fullChapter && contextRadius === 0 ? 'var(--bg-surface)' : 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                Target
              </button>
              <button
                type="button"
                onClick={() => {
                  setFullChapter(false);
                  setContextRadius(3);
                }}
                className="min-h-[28px] rounded px-2 py-0.5 text-[11px] font-medium whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor:
                    !fullChapter && contextRadius === 3 ? 'var(--bg-surface)' : 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                Surrounding (±3)
              </button>
              <button
                type="button"
                onClick={() => setFullChapter(true)}
                className="min-h-[28px] rounded px-2 py-0.5 text-[11px] font-medium whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: fullChapter ? 'var(--bg-surface)' : 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                Full Ch. {anchor.chapter}
              </button>
            </div>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${anchor.label}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {chapterVerses ? (
        <div className="font-serif-book text-[15px] leading-relaxed max-h-72 overflow-y-auto pr-1">
          <p>
            {rows.map((row, idx) => (
              <span
                key={row.verse}
                style={{
                  color: row.isPrimary ? 'var(--text-primary)' : 'var(--text-muted)',
                  fontWeight: row.isPrimary ? 500 : 400,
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
      ) : (
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          Loading full LSV Scripture passage for {anchor.label}...
        </p>
      )}

      <div
        className="pt-2.5 border-t space-y-1.5 text-xs leading-relaxed"
        style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
      >
        <p>
          <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
            Literary &amp; Historical Setting:{' '}
          </span>
          {anchor.contextExplanation}
        </p>
        {anchor.originalLanguageNote && (
          <p>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Original Language (Principle 2):{' '}
            </span>
            {anchor.originalLanguageNote}
          </p>
        )}
        {anchor.historicalEvidenceNote && (
          <p>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Historical Evidence (Principle 4 &amp; 20):{' '}
            </span>
            {anchor.historicalEvidenceNote}
          </p>
        )}
        {principles.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5">
            <span style={{ color: 'var(--text-muted)' }}>
              Principles applied:{' '}
              {principles.map((p) => p && `#${p.id} ${p.title}`).join(' · ')}
            </span>
            {onOpenPrinciplesGuide && (
              <button
                type="button"
                onClick={onOpenPrinciplesGuide}
                className="underline underline-offset-4 cursor-pointer"
                style={{ color: 'var(--accent-primary)' }}
              >
                View 20 Principles
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
