import { BookOpen, Compass } from 'lucide-react';
import { useState } from 'react';
import { ESCHATOLOGY_UNIT_MATRICES } from '../data/eschatologyMatrix';
import { ImportedBibleBooks } from '../utils/localBibleStore';

interface EschatologyMatrixPanelProps {
  unitId: string;
  bible: ImportedBibleBooks | null;
}

export function EschatologyMatrixPanel({ unitId, bible }: EschatologyMatrixPanelProps) {
  const [selectedTradition, setSelectedTradition] = useState<
    'Preterist' | 'Idealist' | 'Historicist' | 'Futurist'
  >('Idealist');
  const [openRootLabel, setOpenRootLabel] = useState<string | null>(null);

  const matrix =
    ESCHATOLOGY_UNIT_MATRICES.find((m) => m.unitId === unitId) ?? ESCHATOLOGY_UNIT_MATRICES[0];

  if (!matrix) return null;

  const activePerspective =
    matrix.perspectives.find((p) => p.tradition === selectedTradition) ?? matrix.perspectives[0];

  return (
    <div className="space-y-5">
      {/* Part 1: Four Historic Christian Traditions */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Historic Christian Views (Nuance Under Principles 3, 5, 11 &amp; 14)</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {matrix.perspectives.map((p) => {
            const active = p.tradition === activePerspective.tradition;
            return (
              <button
                key={p.tradition}
                type="button"
                onClick={() => setSelectedTradition(p.tradition)}
                className="min-h-[34px] rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                  color: active ? 'var(--accent-text-on-solid)' : 'var(--text-primary)',
                }}
              >
                {p.tradition}
              </button>
            );
          })}
        </div>

        <div
          className="rounded-lg border p-3.5 space-y-2 text-[13px] leading-relaxed"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <p style={{ color: 'var(--text-primary)' }}>{activePerspective.summary}</p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold" style={{ color: 'var(--success-fg)' }}>
              20-Principles Strength:{' '}
            </span>
            {activePerspective.principleStrength}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
              Hermeneutical Caution:{' '}
            </span>
            {activePerspective.principleCaution}
          </p>
        </div>
      </div>

      {/* Part 2: Old Testament Prophetic Roots Map */}
      <div
        className="pt-4 border-t space-y-3"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <h3 className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
          Old Testament Roots Map (Daniel, Ezekiel, Isaiah &amp; Zechariah)
        </h3>

        <div className="space-y-2.5">
          {matrix.otRoots.map((root) => {
            const open = openRootLabel === root.referenceLabel;
            const chVerses = bible?.books?.[root.bookId]?.[root.chapter - 1];
            const fromV = Math.max(1, root.startVerse - 1);
            const toV = chVerses ? Math.min(chVerses.length, root.endVerse + 1) : root.endVerse;

            return (
              <div
                key={root.referenceLabel}
                className="rounded-lg border p-3 space-y-2 text-xs"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold" style={{ color: 'var(--text-muted)' }}>
                    {root.prophet} ·{' '}
                    <span style={{ color: 'var(--accent-primary)' }}>{root.referenceLabel}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenRootLabel(open ? null : root.referenceLabel)
                    }
                    className="inline-flex items-center gap-1 font-medium underline underline-offset-4 cursor-pointer"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    <span>{open ? 'Hide LSV Text' : 'Read in Context'}</span>
                  </button>
                </div>

                <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {root.connection}
                </p>

                {open && (
                  <div
                    className="rounded border p-3 space-y-1"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    {chVerses ? (
                      <p className="font-serif-book text-[14px] leading-relaxed">
                        {Array.from({ length: toV - fromV + 1 }, (_, i) => fromV + i).map((v) => {
                          const isPrimary = v >= root.startVerse && v <= root.endVerse;
                          return (
                            <span
                              key={v}
                              style={{
                                color: isPrimary ? 'var(--text-primary)' : 'var(--text-muted)',
                                fontWeight: isPrimary ? 500 : 400,
                              }}
                            >
                              <sup className="font-sans-ui mr-1 text-[0.65em] tabular-nums">{v}</sup>
                              {chVerses[v - 1]}{' '}
                            </span>
                          );
                        })}
                      </p>
                    ) : (
                      <p style={{ color: 'var(--text-muted)' }}>Loading LSV passage...</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
