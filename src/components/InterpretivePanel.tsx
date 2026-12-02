import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { TWENTY_PRINCIPLES } from '../data/principles';
import { InterpretiveNotes } from '../types/reader';

interface InterpretivePanelProps {
  notes: InterpretiveNotes;
  onOpenPrinciplesGuide: () => void;
}

export function InterpretivePanel({
  notes,
  onOpenPrinciplesGuide,
}: InterpretivePanelProps) {
  const [expanded, setExpanded] = useState(true);

  const referencedPrinciples = TWENTY_PRINCIPLES.filter((p) =>
    notes.principleIds.includes(p.id)
  );

  return (
    <aside
      aria-label="Interpretive context following the 20 Principles"
      className="rounded-xl border p-5 sm:p-6 transition-colors duration-150"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Interpretive Context
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium cursor-pointer"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span>{expanded ? 'Collapse' : 'Expand'}</span>
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 space-y-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <div>
            <h3 className="text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              Ancient World, Setting &amp; Audience
            </h3>
            <p className="text-[13px] leading-relaxed">{notes.ancientWorldAndSetting}</p>
          </div>

          <div className="pt-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            <h3 className="text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              Genre, Purpose &amp; Flow
            </h3>
            <p className="text-[13px] leading-relaxed">{notes.genreAndIntent}</p>
          </div>

          <div className="pt-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            <h3 className="text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              Original Languages &amp; Literary Devices
            </h3>
            <p className="text-[13px] leading-relaxed">{notes.languagesAndDevices}</p>
          </div>

          <div className="pt-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            <h3 className="text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              Covenant, Canon &amp; Intertextuality
            </h3>
            <p className="text-[13px] leading-relaxed">{notes.canonicalAndCovenant}</p>
          </div>

          <div className="pt-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            <h3 className="text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              Translation &amp; Manuscript Note
            </h3>
            <p className="text-[13px] leading-relaxed">{notes.textualAndTranslation}</p>
          </div>

          {referencedPrinciples.length > 0 && (
            <div className="pt-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Active Principles
                </span>
                <button
                  type="button"
                  onClick={onOpenPrinciplesGuide}
                  className="text-xs font-medium underline underline-offset-4 cursor-pointer"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  View all 20
                </button>
              </div>
              <ul className="space-y-1.5 text-xs">
                {referencedPrinciples.map((p) => (
                  <li key={p.id} className="leading-snug">
                    <span className="font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                      {String(p.id).padStart(2, '0')}.
                    </span>{' '}
                    <span>{p.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
