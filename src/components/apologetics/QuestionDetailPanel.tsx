import { Bookmark, CheckCircle2, ExternalLink, NotebookPen, Play } from 'lucide-react';
import { useState } from 'react';
import { APOLOGETICS_TRACKS } from '../../data/apologeticsQuestions';
import { TWENTY_PRINCIPLES } from '../../data/principles';
import {
  ApologeticsMasteryLevel,
  ApologeticsNoteEntry,
  ApologeticsQuestion,
  FontSizeOption,
} from '../../types/reader';
import { ImportedBibleBooks } from '../../utils/localBibleStore';
import { ContextualScriptureBox } from './ContextualScriptureBox';

interface QuestionDetailPanelProps {
  question: ApologeticsQuestion;
  bible: ImportedBibleBooks | null;
  fontSize: FontSizeOption;
  isBookmarked: boolean;
  masteryLevel: ApologeticsMasteryLevel;
  noteEntry?: ApologeticsNoteEntry;
  onToggleBookmark: (id: string) => void;
  onSetMastery: (id: string, level: ApologeticsMasteryLevel) => void;
  onSaveNote: (id: string, note: string, takeaway: string) => void;
  onOpenPrinciplesGuide: () => void;
}

type AnswerLayer =
  | 'summary'
  | 'argument'
  | 'principles'
  | 'steelman'
  | 'perspectives';

const LAYER_TABS: { id: AnswerLayer; label: string }[] = [
  { id: 'summary', label: '60s Summary' },
  { id: 'argument', label: 'Step-by-Step' },
  { id: 'principles', label: '20 Principles & Scripture' },
  { id: 'steelman', label: 'Steel-Man' },
  { id: 'perspectives', label: 'Views, Videos & Sources' },
];

const MASTERY_OPTIONS: { id: ApologeticsMasteryLevel; label: string }[] = [
  { id: 'unstarted', label: 'Studying' },
  { id: 'practicing', label: 'Practicing' },
  { id: 'mastered', label: 'Mastered' },
];

const BODY_FONT_CLASSES: Record<FontSizeOption, string> = {
  sm: 'text-[15px] leading-[1.75]',
  base: 'text-[16px] leading-[1.8]',
  lg: 'text-[17px] leading-[1.85]',
  xl: 'text-[18px] leading-[1.85]',
};

export function QuestionDetailPanel({
  question,
  bible,
  fontSize,
  isBookmarked,
  masteryLevel,
  noteEntry,
  onToggleBookmark,
  onSetMastery,
  onSaveNote,
  onOpenPrinciplesGuide,
}: QuestionDetailPanelProps) {
  const [activeLayer, setActiveLayer] = useState<AnswerLayer>('summary');
  const [openAnchorLabel, setOpenAnchorLabel] = useState<string | null>(
    question.scripturalAnchors[0]?.label ?? null
  );
  const [inspectedPrincipleId, setInspectedPrincipleId] = useState<number | null>(null);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [draftNote, setDraftNote] = useState(noteEntry?.note ?? '');
  const [draftTakeaway, setDraftTakeaway] = useState(noteEntry?.highlightedTakeaway ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  // Keep draft synced when switching questions
  const [lastQId, setLastQId] = useState(question.id);
  if (lastQId !== question.id) {
    setLastQId(question.id);
    setDraftNote(noteEntry?.note ?? '');
    setDraftTakeaway(noteEntry?.highlightedTakeaway ?? '');
    setOpenAnchorLabel(question.scripturalAnchors[0]?.label ?? null);
    setInspectedPrincipleId(null);
    setSavedNotice(false);
  }

  const trackMeta = APOLOGETICS_TRACKS.find((t) => t.id === question.trackId);
  const inspectedPrinciple =
    inspectedPrincipleId !== null
      ? TWENTY_PRINCIPLES.find((p) => p.id === inspectedPrincipleId) ?? null
      : null;

  return (
    <article
      className="rounded-xl border p-5 sm:p-8 space-y-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      {/* Question Header & Controls */}
      <header className="space-y-4 pb-5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2" style={{ color: 'var(--text-muted)' }}>
            <span>{trackMeta?.title}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Updated {question.updatedAt}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleBookmark(question.id)}
              aria-pressed={isBookmarked}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
              style={{
                backgroundColor: isBookmarked ? 'var(--bg-elevated)' : 'transparent',
                borderColor: isBookmarked ? 'var(--accent-primary)' : 'var(--border-hairline)',
                color: isBookmarked ? 'var(--accent-primary)' : 'var(--text-primary)',
              }}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>

            <button
              type="button"
              onClick={() => setNotebookOpen((prev) => !prev)}
              aria-expanded={notebookOpen}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
              style={{
                backgroundColor: notebookOpen ? 'var(--bg-elevated)' : 'transparent',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Personal Note</span>
            </button>
          </div>
        </div>

        <h2
          className="font-serif-book text-xl sm:text-2xl font-semibold tracking-tight text-balance"
          style={{ color: 'var(--text-primary)' }}
        >
          {question.question}
        </h2>

        {/* Tone & Posture Guardrail + Mastery Selector */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Posture &amp; Tone:{' '}
            </span>
            {question.postureNote}
          </p>

          <div
            className="inline-flex rounded-lg border p-0.5 shrink-0 self-start sm:self-auto"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
            }}
            role="group"
            aria-label="Topic mastery tracking"
          >
            {MASTERY_OPTIONS.map((opt) => {
              const active = masteryLevel === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSetMastery(question.id, opt.id)}
                  className="min-h-[32px] rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active
                      ? opt.id === 'mastered'
                        ? 'var(--success-bg)'
                        : 'var(--bg-surface)'
                      : 'transparent',
                    color: active
                      ? opt.id === 'mastered'
                        ? 'var(--success-fg)'
                        : 'var(--text-primary)'
                      : 'var(--text-secondary)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Optional Inline Personal Notebook Drawer */}
      {notebookOpen && (
        <div
          className="rounded-xl border p-4 space-y-3"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              Personal Study Note &amp; Highlighted Takeaway
            </span>
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--success-fg)' }}>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Saved to Notebook
              </span>
            )}
          </div>

          <div className="space-y-2.5">
            <div>
              <label
                htmlFor="apologetics-takeaway"
                className="block text-[11px] font-medium mb-1"
                style={{ color: 'var(--text-secondary)' }}
              >
                Highlighted Key Takeaway (one sentence to remember)
              </label>
              <input
                id="apologetics-takeaway"
                type="text"
                value={draftTakeaway}
                onChange={(e) => setDraftTakeaway(e.target.value)}
                placeholder="e.g., Principle 15 explains how Mosaic laws restrained ancient hardness toward Christ's ideal..."
                className="min-h-[38px] w-full rounded-lg border px-3 py-1.5 text-xs"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div>
              <label
                htmlFor="apologetics-note"
                className="block text-[11px] font-medium mb-1"
                style={{ color: 'var(--text-secondary)' }}
              >
                Study Reflections &amp; Conversation Questions
              </label>
              <textarea
                id="apologetics-note"
                rows={3}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                placeholder="Write your own notes, questions to revisit, or Scripture links..."
                className="w-full rounded-lg border p-3 text-xs leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  onSaveNote(question.id, draftNote, draftTakeaway);
                  setSavedNotice(true);
                  setTimeout(() => setSavedNotice(false), 2500);
                }}
                className="inline-flex min-h-[36px] items-center rounded-lg px-4 py-1.5 text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-text-on-solid)',
                }}
              >
                Save to Notebook
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Layered Depth Switcher */}
      <div
        className="flex flex-wrap gap-1.5 rounded-lg border p-1"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-hairline)',
        }}
        role="tablist"
        aria-label="Layered answer depth"
      >
        {LAYER_TABS.map((tab) => {
          const active = activeLayer === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveLayer(tab.id)}
              className="min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
              style={{
                backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* LAYER 1: 60-Second Summary */}
      {activeLayer === 'summary' && (
        <div className={`space-y-6 ${BODY_FONT_CLASSES[fontSize]}`}>
          <div className="space-y-2">
            <h3 className="font-sans-ui text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
              Fair Framing of the Objection
            </h3>
            <p className="font-serif-book" style={{ color: 'var(--text-secondary)' }}>
              {question.sixtySecondSummary.objectionFraming}
            </p>
          </div>

          <div
            className="pt-5 border-t space-y-2"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <h3 className="font-sans-ui text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
              60-Second Core Response
            </h3>
            <p className="font-serif-book" style={{ color: 'var(--text-primary)' }}>
              {question.sixtySecondSummary.coreResponse}
            </p>
          </div>

          <div
            className="pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
          >
            <span>
              Anchored in Principles{' '}
              {question.principleProofs.map((p) => `#${p.principleId}`).join(', ')}
            </span>
            <button
              type="button"
              onClick={() => setActiveLayer('argument')}
              className="font-medium underline underline-offset-4 cursor-pointer"
              style={{ color: 'var(--accent-primary)' }}
            >
              Read Step-by-Step Rationale →
            </button>
          </div>

          {question.videoResources && question.videoResources.length > 0 && (
            <div
              className="pt-4 border-t space-y-2.5"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <span className="block font-sans-ui text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Recommended Video Explanations (YouTube)
              </span>
              <div className="flex flex-wrap gap-2">
                {question.videoResources.map((video) => (
                  <a
                    key={video.url}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-sans-ui text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Play className="h-3 w-3 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                    <span>
                      {video.speaker}: {video.title}
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0" style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* LAYER 2: Step-by-Step Argument */}
      {activeLayer === 'argument' && (
        <div className="space-y-4">
          {question.argumentSteps.map((step) => (
            <div
              key={step.stepNumber}
              className="rounded-lg border p-4 space-y-1.5"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  className="text-sm font-semibold tabular-nums"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {String(step.stepNumber).padStart(2, '0')}. {step.claim}
                </h3>
                <div className="flex flex-wrap items-center gap-1">
                  {step.principleIds.map((pid) => (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => {
                        setActiveLayer('principles');
                        setInspectedPrincipleId(pid);
                      }}
                      title={`Inspect Principle #${pid}`}
                      className="min-h-[26px] rounded border px-1.5 text-[11px] font-semibold tabular-nums cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      P{pid}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-[14px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {step.rationale}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* LAYER 3: 20-Principles Proofs & Contextual Scriptural Anchors */}
      {activeLayer === 'principles' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                How the 20 Principles Prove This Point
              </h3>
              <button
                type="button"
                onClick={onOpenPrinciplesGuide}
                className="text-xs font-medium underline underline-offset-4 cursor-pointer"
                style={{ color: 'var(--accent-primary)' }}
              >
                Full 20 Principles Guide
              </button>
            </div>

            <div className="space-y-2.5">
              {question.principleProofs.map((proof) => {
                const p = TWENTY_PRINCIPLES.find((item) => item.id === proof.principleId);
                if (!p) return null;
                const expanded = inspectedPrincipleId === p.id;
                return (
                  <div
                    key={p.id}
                    className="rounded-lg border p-3.5 space-y-1.5"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="text-xs font-semibold tabular-nums"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        Principle {String(p.id).padStart(2, '0')} · {p.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setInspectedPrincipleId(expanded ? null : p.id)}
                        className="text-[11px] font-medium underline underline-offset-4 cursor-pointer"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {expanded ? 'Hide definition' : 'Full definition'}
                      </button>
                    </div>
                    <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {proof.howItProvesPoint}
                    </p>
                    {expanded && (
                      <p
                        className="pt-2 border-t text-xs leading-relaxed"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {p.summary} — {p.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {inspectedPrinciple &&
              !question.principleProofs.some((pr) => pr.principleId === inspectedPrinciple.id) && (
                <div
                  className="rounded-lg border p-3.5 space-y-1"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                      Principle {String(inspectedPrinciple.id).padStart(2, '0')} ·{' '}
                      {inspectedPrinciple.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => setInspectedPrincipleId(null)}
                      className="text-[11px] underline cursor-pointer"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Close
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {inspectedPrinciple.summary} — {inspectedPrinciple.detail}
                  </p>
                </div>
              )}
          </div>

          <div className="pt-5 border-t space-y-3" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Contextual Scriptural &amp; Historical Anchors
              </h3>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Opens live LSV text in surrounding context
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {question.scripturalAnchors.map((anchor) => {
                const active = openAnchorLabel === anchor.label;
                return (
                  <button
                    key={anchor.label}
                    type="button"
                    onClick={() =>
                      setOpenAnchorLabel(active ? null : anchor.label)
                    }
                    className="min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                      color: active ? 'var(--accent-text-on-solid)' : 'var(--accent-primary)',
                    }}
                  >
                    {anchor.label}
                  </button>
                );
              })}
            </div>

            {openAnchorLabel &&
              (() => {
                const activeAnchor = question.scripturalAnchors.find(
                  (a) => a.label === openAnchorLabel
                );
                if (!activeAnchor) return null;
                return (
                  <ContextualScriptureBox
                    anchor={activeAnchor}
                    bible={bible}
                    onClose={() => setOpenAnchorLabel(null)}
                    onOpenPrinciplesGuide={onOpenPrinciplesGuide}
                  />
                );
              })()}
          </div>
        </div>
      )}

      {/* LAYER 4: Steel-Manning & Counter-Objections */}
      {activeLayer === 'steelman' && (
        <div className="space-y-4">
          {question.counterObjections.map((co, idx) => (
            <div
              key={idx}
              className="rounded-lg border p-4 sm:p-5 space-y-3"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="space-y-1">
                <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                  Strongest Skeptic Pushback (Steel-Man)
                </span>
                <p
                  className="font-serif-book text-[16px] leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  “{co.steelManObjection}”
                </p>
              </div>
              <div
                className="pt-3 border-t space-y-1.5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    Direct Response
                  </span>
                  <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    Principles {co.principleIds.map((p) => `#${p}`).join(', ')}
                  </span>
                </div>
                <p className="text-[14px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {co.directResponse}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* LAYER 5: Intra-Tradition Perspectives & Transparent Scholarly Sources */}
      {activeLayer === 'perspectives' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Faithful Intra-Tradition Perspectives (Nuance Without False Uniformity)
            </h3>
            <div className="space-y-3">
              {question.intraTraditionPerspectives.map((persp) => (
                <div
                  key={persp.positionTitle}
                  className="rounded-lg border p-4 space-y-1"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {persp.positionTitle}
                    </h4>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {persp.proponentsOrTradition}
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {persp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {question.videoResources && question.videoResources.length > 0 && (
            <div className="pt-5 border-t space-y-3" style={{ borderColor: 'var(--border-hairline)' }}>
              <h3 className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Recommended YouTube Video Explanations
              </h3>
              <div className="space-y-2.5">
                {question.videoResources.map((video) => (
                  <a
                    key={video.url}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg border p-3.5 space-y-1 transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 text-sm font-semibold"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{video.title}</span>
                      </span>
                      <span
                        className="inline-flex items-center gap-1 text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span>Watch on YouTube</span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-primary)' }}>
                      {video.speaker} · <span style={{ color: 'var(--text-muted)' }}>{video.channel}</span>
                    </div>
                    {video.note && (
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {video.note}
                      </p>
                    )}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="pt-5 border-t space-y-2" style={{ borderColor: 'var(--border-hairline)' }}>
            <h3 className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              Transparent Scholarly &amp; Theological Sources
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {question.scholarlySources.map((src) => (
                <li key={src}>· {src}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}
