import { ArrowRight, CheckCircle2, Circle, Clock, NotebookPen } from 'lucide-react';
import { useState } from 'react';
import { APOLOGETICS_STUDY_PATHS } from '../../data/apologeticsTools';
import { TWENTY_PRINCIPLES } from '../../data/principles';
import { ApologeticsNoteEntry } from '../../types/reader';

interface StudyPathsPanelProps {
  completedStepIds: string[];
  notesMap: Record<string, ApologeticsNoteEntry>;
  onToggleStep: (stepId: string) => void;
  onSaveNote: (questionId: string, note: string, takeaway: string) => void;
  onJumpToQuestion: (questionId: string) => void;
  onOpenPrinciplesGuide: () => void;
}

export function StudyPathsPanel({
  completedStepIds,
  notesMap,
  onToggleStep,
  onSaveNote,
  onJumpToQuestion,
  onOpenPrinciplesGuide,
}: StudyPathsPanelProps) {
  const [selectedPathId, setSelectedPathId] = useState<string>(
    APOLOGETICS_STUDY_PATHS[0]?.id ?? ''
  );
  const [openReflectionStepId, setOpenReflectionStepId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState('');
  const [savedStepId, setSavedStepId] = useState<string | null>(null);

  const activePath =
    APOLOGETICS_STUDY_PATHS.find((p) => p.id === selectedPathId) ??
    APOLOGETICS_STUDY_PATHS[0];

  const completedInActive = activePath
    ? activePath.steps.filter((s) => completedStepIds.includes(s.id)).length
    : 0;
  const totalInActive = activePath?.steps.length ?? 0;
  const progressPercent =
    totalInActive > 0 ? Math.round((completedInActive / totalInActive) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Path Selector Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {APOLOGETICS_STUDY_PATHS.map((path) => {
          const isSelected = activePath?.id === path.id;
          const done = path.steps.filter((s) => completedStepIds.includes(s.id)).length;
          const pct = Math.round((done / path.steps.length) * 100);

          return (
            <button
              key={path.id}
              type="button"
              onClick={() => {
                setSelectedPathId(path.id);
                setOpenReflectionStepId(null);
              }}
              className="text-left rounded-xl border p-4 space-y-2.5 transition-colors cursor-pointer"
              style={{
                backgroundColor: isSelected ? 'var(--bg-surface)' : 'var(--bg-canvas)',
                borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1 tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {path.estimatedMinutes} min
                </span>
                <span
                  className="font-medium tabular-nums"
                  style={{ color: done === path.steps.length ? 'var(--success-fg)' : 'var(--text-secondary)' }}
                >
                  {done}/{path.steps.length} done
                </span>
              </div>

              <h3
                className="font-serif-book text-sm font-semibold leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {path.title}
              </h3>

              <div
                className="h-1 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: done === path.steps.length ? 'var(--success-fg)' : 'var(--accent-primary)',
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Path Detail */}
      {activePath && (
        <section
          className="rounded-xl border p-5 sm:p-8 space-y-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <header
            className="space-y-3 pb-5 border-b"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span style={{ color: 'var(--text-muted)' }}>
                Guided Study Module · <span className="tabular-nums">{activePath.estimatedMinutes} min</span> ·{' '}
                <span className="tabular-nums">{progressPercent}% complete</span>
              </span>
              <button
                type="button"
                onClick={onOpenPrinciplesGuide}
                className="underline underline-offset-4 cursor-pointer"
                style={{ color: 'var(--accent-primary)' }}
              >
                Open 20 Principles Guide
              </button>
            </div>

            <h2
              className="font-serif-book text-xl sm:text-2xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {activePath.title}
            </h2>

            <p className="text-sm leading-relaxed max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
              {activePath.subtitle}
            </p>

            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Core Hermeneutical Focus:{' '}
              {activePath.principleFocus
                .map((pid) => {
                  const p = TWENTY_PRINCIPLES.find((item) => item.id === pid);
                  return p ? `#${p.id} ${p.title}` : `#${pid}`;
                })
                .join(' · ')}
            </p>
          </header>

          <div className="space-y-4">
            {activePath.steps.map((step) => {
              const isDone = completedStepIds.includes(step.id);
              const existingNote = notesMap[step.questionId];
              const isReflecting = openReflectionStepId === step.id;

              return (
                <div
                  key={step.id}
                  className="rounded-xl border p-4 sm:p-5 space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: isDone ? 'var(--success-border)' : 'var(--border-hairline)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleStep(step.id)}
                      aria-pressed={isDone}
                      className="flex items-start gap-2.5 text-left cursor-pointer group"
                    >
                      {isDone ? (
                        <CheckCircle2
                          className="h-5 w-5 mt-0.5 shrink-0"
                          style={{ color: 'var(--success-fg)' }}
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="h-5 w-5 mt-0.5 shrink-0"
                          style={{ color: 'var(--text-muted)' }}
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <h3
                          className="text-sm sm:text-base font-semibold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {step.title}
                        </h3>
                        <span
                          className="text-[11px]"
                          style={{ color: isDone ? 'var(--success-fg)' : 'var(--text-muted)' }}
                        >
                          {isDone ? 'Completed' : 'Click to mark step complete'}
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onJumpToQuestion(step.questionId)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <span>Read Full Entry</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Scripture &amp; Principle Focus:{' '}
                    </span>
                    {step.focusPrompt}
                  </p>

                  <div
                    className="pt-3 border-t flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        Reflection:{' '}
                      </span>
                      {step.reflectionQuestion}
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        if (isReflecting) {
                          setOpenReflectionStepId(null);
                        } else {
                          setDraftNote(existingNote?.note ?? '');
                          setOpenReflectionStepId(step.id);
                        }
                      }}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                      style={{
                        backgroundColor: isReflecting ? 'var(--bg-elevated)' : 'transparent',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{existingNote?.note ? 'Edit Reflection' : 'Write Reflection'}</span>
                    </button>
                  </div>

                  {isReflecting && (
                    <div className="space-y-2 pt-2">
                      <textarea
                        rows={3}
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        placeholder="Record your reflection—this saves directly to your Notebook for this topic..."
                        className="w-full rounded-lg border p-3 text-xs leading-relaxed"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-primary)',
                        }}
                      />
                      <div className="flex items-center justify-between gap-2">
                        {savedStepId === step.id ? (
                          <span className="text-xs font-medium" style={{ color: 'var(--success-fg)' }}>
                            Saved to Personal Notebook
                          </span>
                        ) : (
                          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                            Synced with Question Bank Notebook
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            onSaveNote(
                              step.questionId,
                              draftNote,
                              existingNote?.highlightedTakeaway ?? ''
                            );
                            setSavedStepId(step.id);
                            setTimeout(() => setSavedStepId(null), 2500);
                          }}
                          className="inline-flex min-h-[34px] items-center rounded-lg px-3.5 py-1 text-xs font-semibold cursor-pointer"
                          style={{
                            backgroundColor: 'var(--accent-primary)',
                            color: 'var(--accent-text-on-solid)',
                          }}
                        >
                          Save Reflection
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
