import { Check, ChevronLeft, ChevronRight, Eye, EyeOff } from 'lucide-react';
import { useMemo } from 'react';
import {
  DailyReadingEntry,
  FontSizeOption,
  ScriptureNoteEntry,
  VerseHighlightColor,
} from '../types/reader';
import { ImportedBibleBooks } from '../utils/localBibleStore';
import { AudioReadAloudBar } from './AudioReadAloudBar';
import { InterpretivePanel } from './InterpretivePanel';
import { LexiconPanel } from './LexiconPanel';
import { ScriptureMarginNoteCard } from './ScriptureMarginNoteCard';

interface DailyReadingViewProps {
  readings: DailyReadingEntry[];
  bible: ImportedBibleBooks | null;
  currentIndex: number;
  completedIds: string[];
  fontSize: FontSizeOption;
  showVerseNumbers: boolean;
  showStudyLens: boolean;
  verseHighlights: Record<string, VerseHighlightColor>;
  scriptureNotes: Record<string, ScriptureNoteEntry>;
  onSelectIndex: (index: number) => void;
  onToggleComplete: (id: string) => void;
  onToggleVerseNumbers: () => void;
  onToggleVerseHighlight: (refKey: string, color?: VerseHighlightColor) => void;
  onSaveScriptureNote: (refKey: string, label: string, note: string) => void;
  onDeleteScriptureNote: (refKey: string) => void;
  onOpenImport: () => void;
  onOpenPrinciples: () => void;
}

const FONT_SIZE_CLASSES: Record<FontSizeOption, string> = {
  sm: 'text-[16px] leading-[1.85]',
  base: 'text-[18px] leading-[1.9]',
  lg: 'text-[20px] leading-[1.95]',
  xl: 'text-[22px] leading-[1.95]',
};

export function DailyReadingView({
  readings,
  bible,
  currentIndex,
  completedIds,
  fontSize,
  showVerseNumbers,
  showStudyLens,
  verseHighlights,
  scriptureNotes,
  onSelectIndex,
  onToggleComplete,
  onToggleVerseNumbers,
  onToggleVerseHighlight,
  onSaveScriptureNote,
  onDeleteScriptureNote,
  onOpenImport,
  onOpenPrinciples,
}: DailyReadingViewProps) {
  const safeIndex = Math.min(Math.max(0, currentIndex), Math.max(0, readings.length - 1));
  const current = readings[safeIndex];

  const audioSegments = useMemo(() => {
    if (!current) return [];
    return current.paragraphs.map((segs) => segs.map((s) => s.text).join(' '));
  }, [current]);

  const joinedText = useMemo(() => audioSegments.join(' '), [audioSegments]);

  if (!current) {
    return (
      <div className="py-12 text-center" style={{ color: 'var(--text-secondary)' }}>
        No daily readings available.
      </div>
    );
  }

  const isComplete = completedIds.includes(current.id);
  const completedCount = readings.filter((r) => completedIds.includes(r.id)).length;

  return (
    <div className="space-y-6">
      {/* Section Header & Day Navigation */}
      <div
        className="flex flex-col gap-4 pb-5 border-b sm:flex-row sm:items-end sm:justify-between"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div>
          <div
            className="flex flex-wrap items-center gap-2 text-xs font-medium tabular-nums"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>Daily Reading</span>
            <span aria-hidden="true">·</span>
            <span>
              Day {safeIndex + 1} of {readings.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {completedCount} of {readings.length} completed
            </span>
          </div>
          <h1
            className="mt-1.5 font-serif-book text-2xl sm:text-3xl font-semibold tracking-tight text-balance"
            style={{ color: 'var(--text-primary)' }}
          >
            {current.title}
          </h1>
          <div
            className="mt-1.5 flex flex-wrap items-center gap-2 text-xs"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="font-medium">{current.reference}</span>
            <span aria-hidden="true">·</span>
            <span>{current.genre}</span>
            <span aria-hidden="true">·</span>
            <span>{current.covenantEra}</span>
          </div>
        </div>

        {/* Previous / Next Day Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectIndex(safeIndex - 1)}
            disabled={safeIndex === 0}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectIndex(safeIndex + 1)}
            disabled={safeIndex >= readings.length - 1}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Layout: Reading Column + Optional Interpretive Margin */}
      <div
        className={
          showStudyLens
            ? 'grid grid-cols-1 gap-8 lg:grid-cols-12 items-start'
            : 'mx-auto max-w-3xl'
        }
      >
        <div className={showStudyLens ? 'lg:col-span-8' : ''}>
          {/* Reading Card */}
          <article
            className="rounded-xl border p-6 sm:p-10 transition-colors duration-150"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {/* Card Controls Strip */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <button
                type="button"
                onClick={onToggleVerseNumbers}
                aria-pressed={showVerseNumbers}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  backgroundColor: showVerseNumbers ? 'var(--bg-elevated)' : 'transparent',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                {showVerseNumbers ? (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{showVerseNumbers ? 'Hide Verse Numbers' : 'Show Verse Numbers'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleComplete(current.id)}
                aria-pressed={isComplete}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  backgroundColor: isComplete ? 'var(--success-bg)' : 'var(--accent-primary)',
                  borderColor: isComplete ? 'var(--success-border)' : 'var(--accent-primary)',
                  color: isComplete ? 'var(--success-fg)' : 'var(--accent-text-on-solid)',
                }}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{isComplete ? 'Completed' : 'Mark Complete'}</span>
              </button>
            </div>

            {/* Audio Read-Aloud */}
            <div className="mb-6">
              <AudioReadAloudBar title={current.title} segments={audioSegments} />
            </div>

            {/* Scripture Prose */}
            <div
              className={`font-serif-book space-y-6 max-w-prose ${FONT_SIZE_CLASSES[fontSize]}`}
              style={{ color: 'var(--text-primary)' }}
            >
              {current.paragraphs.map((segments, pIdx) => (
                <p key={pIdx}>
                  {segments.map((seg, sIdx) => {
                    const hlKey =
                      typeof seg.verse === 'number'
                        ? `daily:${current.id}:${pIdx}:${seg.verse}`
                        : null;
                    const hl = hlKey ? verseHighlights[hlKey] : undefined;
                    return (
                      <span
                        key={sIdx}
                        onClick={() => hlKey && onToggleVerseHighlight(hlKey, 'amber')}
                        title={hlKey ? 'Click to toggle highlight' : undefined}
                        className={hlKey ? 'rounded px-0.5 cursor-pointer transition-colors' : undefined}
                        style={
                          hl
                            ? { backgroundColor: 'rgba(196, 142, 42, 0.22)' }
                            : undefined
                        }
                      >
                        {showVerseNumbers && typeof seg.verse === 'number' && (
                          <sup
                            className="font-sans-ui mr-1.5 text-[0.65em] font-semibold tabular-nums select-none"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {seg.verse}
                          </sup>
                        )}
                        <span>{seg.text}</span>
                        {sIdx < segments.length - 1 ? ' ' : ''}
                      </span>
                    );
                  })}
                </p>
              ))}
            </div>

            {/* Source Attribution / Custom Import Notice */}
            <footer
              className="mt-8 pt-5 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-muted)',
              }}
            >
              <span>
                {current.isSample
                  ? 'Fallback sample text shown while loading LSV.'
                  : current.sourceLabel
                    ? `Word-for-word text: ${current.sourceLabel} (CC BY-SA 4.0)`
                    : 'Loaded from your local custom text import.'}
              </span>
              <button
                type="button"
                onClick={onOpenImport}
                className="font-medium underline underline-offset-4 cursor-pointer whitespace-nowrap"
                style={{ color: 'var(--accent-primary)' }}
              >
                {current.sourceLabel ? 'Import custom text' : 'Manage local text'}
              </button>
            </footer>
          </article>

          <div className="mt-6 space-y-6">
            <ScriptureMarginNoteCard
              refKey={`daily:${current.id}`}
              label={`${current.reference} (${current.title})`}
              existingNote={scriptureNotes[`daily:${current.id}`]}
              onSaveNote={onSaveScriptureNote}
              onDeleteNote={onDeleteScriptureNote}
            />

            <LexiconPanel
              passageText={joinedText}
              bible={bible}
              onOpenPrinciplesGuide={onOpenPrinciples}
            />
          </div>
        </div>

        {showStudyLens && (
          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <InterpretivePanel
              notes={current.notes}
              onOpenPrinciplesGuide={onOpenPrinciples}
            />
          </div>
        )}
      </div>
    </div>
  );
}
