import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BIBLE_BOOKS, ENTIRE_BIBLE_90_SCHEDULE } from '../data/bibleCanon';
import { ContinuousDayEntry, FontSizeOption, ScriptureNoteEntry } from '../types/reader';
import { AudioReadAloudBar } from './AudioReadAloudBar';
import { InterpretivePanel } from './InterpretivePanel';
import { ScriptureMarginNoteCard } from './ScriptureMarginNoteCard';

interface Continuous90ViewProps {
  days: ContinuousDayEntry[];
  currentDay: number;
  completedDays: number[];
  fontSize: FontSizeOption;
  showStudyLens: boolean;
  scriptureNotes: Record<string, ScriptureNoteEntry>;
  onSelectDay: (day: number) => void;
  onToggleDayComplete: (day: number) => void;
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

export function Continuous90View({
  days,
  currentDay,
  completedDays,
  fontSize,
  showStudyLens,
  scriptureNotes,
  onSelectDay,
  onToggleDayComplete,
  onSaveScriptureNote,
  onDeleteScriptureNote,
  onOpenImport,
  onOpenPrinciples,
}: Continuous90ViewProps) {
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [selectorTab, setSelectorTab] = useState<'days' | 'books'>('days');

  const activeEntry = days.find((d) => d.day === currentDay) ?? days[0];
  const isComplete = completedDays.includes(currentDay);
  const progressPct = Math.round((completedDays.length / 90) * 100);

  const bookToDayRange = useMemo(() => {
    const map = new Map<string, { startDay: number; endDay: number }>();
    for (const plan of ENTIRE_BIBLE_90_SCHEDULE) {
      for (const slice of plan.slices) {
        const existing = map.get(slice.book.id);
        if (!existing) {
          map.set(slice.book.id, { startDay: plan.day, endDay: plan.day });
        } else {
          existing.endDay = plan.day;
        }
      }
    }
    return map;
  }, []);

  const oldTestamentBooks = useMemo(
    () => BIBLE_BOOKS.filter((b) => b.testament === 'Old Testament'),
    []
  );
  const newTestamentBooks = useMemo(
    () => BIBLE_BOOKS.filter((b) => b.testament === 'New Testament'),
    []
  );

  return (
    <div className="space-y-6">
      {/* Section Header & Progress */}
      <div
        className="pb-5 border-b space-y-4"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div
              className="flex flex-wrap items-center gap-2 text-xs font-medium tabular-nums"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>90-Day Entire Bible</span>
              <span aria-hidden="true">·</span>
              <span>66 Books · 1,189 Chapters</span>
              <span aria-hidden="true">·</span>
              <span>Day {currentDay} of 90</span>
            </div>
            <h1
              className="mt-1.5 font-serif-book text-2xl sm:text-3xl font-semibold tracking-tight text-balance"
              style={{ color: 'var(--text-primary)' }}
            >
              {activeEntry.title}
            </h1>
            <div
              className="mt-1.5 flex flex-wrap items-center gap-2 text-xs"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span className="font-medium">{activeEntry.reference}</span>
              <span aria-hidden="true">·</span>
              <span>{activeEntry.era}</span>
            </div>
          </div>

          {/* Day Navigation & Day/Book Selector Trigger */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectDay(currentDay - 1)}
              disabled={currentDay <= 1}
              aria-label="Previous day"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectorOpen((prev) => !prev)}
              aria-expanded={selectorOpen}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap tabular-nums transition-colors cursor-pointer"
              style={{
                backgroundColor: selectorOpen ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Day {currentDay} / 90</span>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onSelectDay(currentDay + 1)}
              disabled={currentDay >= 90}
              aria-label="Next day"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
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

        {/* 90-Day Progress Bar */}
        <div className="space-y-1.5">
          <div
            className="flex items-center justify-between text-xs tabular-nums"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span>Entire Bible 90-Day Progress</span>
            <span className="font-medium">
              {completedDays.length} of 90 days ({progressPct}%)
            </span>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
            role="progressbar"
            aria-valuenow={completedDays.length}
            aria-valuemin={0}
            aria-valuemax={90}
            aria-label="90-Day Continuous entire Bible reading progress"
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                backgroundColor: 'var(--accent-primary)',
              }}
            />
          </div>
        </div>

        {/* Expandable Day Grid & Full 66-Book Canonical Navigator */}
        {selectorOpen && (
          <div
            className="rounded-xl border p-4 sm:p-5 space-y-4"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex rounded-lg border p-1"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectorTab('days')}
                  className="min-h-[36px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selectorTab === 'days' ? 'var(--bg-surface)' : 'transparent',
                    color: 'var(--text-primary)',
                  }}
                >
                  Days 1–90
                </button>
                <button
                  type="button"
                  onClick={() => setSelectorTab('books')}
                  className="min-h-[36px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selectorTab === 'books' ? 'var(--bg-surface)' : 'transparent',
                    color: 'var(--text-primary)',
                  }}
                >
                  All 66 Books
                </button>
              </div>

              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {activeEntry.reference}
              </span>
            </div>

            {selectorTab === 'days' ? (
              <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-1.5">
                {days.map((item) => {
                  const done = completedDays.includes(item.day);
                  const selected = item.day === currentDay;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => {
                        onSelectDay(item.day);
                        setSelectorOpen(false);
                      }}
                      title={`Day ${item.day}: ${item.reference}`}
                      className="relative flex min-h-[40px] items-center justify-center rounded-md border text-xs font-medium tabular-nums transition-colors cursor-pointer"
                      style={{
                        backgroundColor: selected
                          ? 'var(--accent-primary)'
                          : done
                            ? 'var(--success-bg)'
                            : 'transparent',
                        borderColor: selected
                          ? 'var(--accent-primary)'
                          : done
                            ? 'var(--success-border)'
                            : 'var(--border-hairline)',
                        color: selected
                          ? 'var(--accent-text-on-solid)'
                          : done
                            ? 'var(--success-fg)'
                            : 'var(--text-primary)',
                      }}
                    >
                      <span>{item.day}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <h3 className="text-xs font-semibold mb-2.5" style={{ color: 'var(--text-secondary)' }}>
                    Old Testament (39 Books · 929 Chapters)
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1.5">
                    {oldTestamentBooks.map((book) => {
                      const range = bookToDayRange.get(book.id);
                      const targetDay = range?.startDay ?? 1;
                      const isCurrent =
                        range && currentDay >= range.startDay && currentDay <= range.endDay;
                      return (
                        <button
                          key={book.id}
                          type="button"
                          onClick={() => {
                            onSelectDay(targetDay);
                            setSelectorOpen(false);
                          }}
                          className="flex min-h-[40px] items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer"
                          style={{
                            backgroundColor: isCurrent ? 'var(--bg-elevated)' : 'transparent',
                            borderColor: isCurrent
                              ? 'var(--accent-primary)'
                              : 'var(--border-hairline)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <span className="truncate font-medium">{book.name}</span>
                          <span
                            className="shrink-0 text-[11px] tabular-nums"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            D{targetDay}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold mb-2.5" style={{ color: 'var(--text-secondary)' }}>
                    New Testament (27 Books · 260 Chapters)
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1.5">
                    {newTestamentBooks.map((book) => {
                      const range = bookToDayRange.get(book.id);
                      const targetDay = range?.startDay ?? 71;
                      const isCurrent =
                        range && currentDay >= range.startDay && currentDay <= range.endDay;
                      return (
                        <button
                          key={book.id}
                          type="button"
                          onClick={() => {
                            onSelectDay(targetDay);
                            setSelectorOpen(false);
                          }}
                          className="flex min-h-[40px] items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer"
                          style={{
                            backgroundColor: isCurrent ? 'var(--bg-elevated)' : 'transparent',
                            borderColor: isCurrent
                              ? 'var(--accent-primary)'
                              : 'var(--border-hairline)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <span className="truncate font-medium">{book.name}</span>
                          <span
                            className="shrink-0 text-[11px] tabular-nums"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            D{targetDay}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Continuous Prose Area */}
      <div
        className={
          showStudyLens
            ? 'grid grid-cols-1 gap-8 lg:grid-cols-12 items-start'
            : 'mx-auto max-w-3xl'
        }
      >
        <div className={showStudyLens ? 'lg:col-span-8' : ''}>
          <article
            className="rounded-xl border p-6 sm:p-10 transition-colors duration-150"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {/* Principle #7 Quiet Framing + Mark Day Complete */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Continuous book prose · No verse or chapter numbers
              </span>

              <button
                type="button"
                onClick={() => onToggleDayComplete(currentDay)}
                aria-pressed={isComplete}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  backgroundColor: isComplete ? 'var(--success-bg)' : 'var(--accent-primary)',
                  borderColor: isComplete ? 'var(--success-border)' : 'var(--accent-primary)',
                  color: isComplete ? 'var(--success-fg)' : 'var(--accent-text-on-solid)',
                }}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{isComplete ? 'Day Completed' : 'Mark Day Complete'}</span>
              </button>
            </div>

            <div className="mb-6">
              <AudioReadAloudBar
                title={`90-Day Day ${currentDay}: ${activeEntry.reference}`}
                segments={activeEntry.proseParagraphs}
              />
            </div>

            {/* Pure Continuous Book Prose (ZERO verse numbers, ZERO chapter numbers, ZERO verse-by-verse breaks) */}
            <div
              className={`font-serif-book space-y-6 max-w-prose ${FONT_SIZE_CLASSES[fontSize]}`}
              style={{ color: 'var(--text-primary)' }}
            >
              {activeEntry.proseParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif-book first-letter:text-5xl first-letter:font-semibold first-letter:leading-none'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Bottom Completion & Day Advance Row */}
            <div
              className="mt-10 pt-6 border-t flex flex-wrap items-center justify-between gap-3"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <button
                type="button"
                onClick={() => onToggleDayComplete(currentDay)}
                aria-pressed={isComplete}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  backgroundColor: isComplete ? 'var(--success-bg)' : 'var(--accent-primary)',
                  borderColor: isComplete ? 'var(--success-border)' : 'var(--accent-primary)',
                  color: isComplete ? 'var(--success-fg)' : 'var(--accent-text-on-solid)',
                }}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{isComplete ? 'Day Completed' : 'Mark Day Complete'}</span>
              </button>

              {currentDay < 90 && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectDay(currentDay + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span>Continue to Day {currentDay + 1}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Footer: Source Attribution & Custom Import Action */}
            <footer
              className="mt-6 pt-5 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-muted)',
              }}
            >
              <span>
                {activeEntry.isSample
                  ? `Loading Day ${currentDay} of the 66-book continuous Bible plan...`
                  : activeEntry.sourceLabel
                    ? `Word-for-word text: ${activeEntry.sourceLabel} (CC BY-SA 4.0) · Day ${currentDay} of 90`
                    : `Day ${currentDay} loaded from your local custom text import.`}
              </span>
              <button
                type="button"
                onClick={onOpenImport}
                className="font-medium underline underline-offset-4 cursor-pointer whitespace-nowrap"
                style={{ color: 'var(--accent-primary)' }}
              >
                {activeEntry.sourceLabel ? 'Import custom text' : 'Manage local text'}
              </button>
            </footer>
          </article>

          <div className="mt-6">
            <ScriptureMarginNoteCard
              refKey={`continuous:day-${currentDay}`}
              label={`Day ${currentDay} (${activeEntry.reference})`}
              existingNote={scriptureNotes[`continuous:day-${currentDay}`]}
              onSaveNote={onSaveScriptureNote}
              onDeleteNote={onDeleteScriptureNote}
            />
          </div>
        </div>

        {showStudyLens && (
          <div className="lg:col-span-4 lg:sticky lg:top-20">
            <InterpretivePanel
              notes={activeEntry.notes}
              onOpenPrinciplesGuide={onOpenPrinciples}
            />
          </div>
        )}
      </div>
    </div>
  );
}
