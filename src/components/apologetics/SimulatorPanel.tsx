import { ArrowRight, CheckCircle2, MessageSquare, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { APOLOGETICS_QUESTIONS, APOLOGETICS_TRACKS } from '../../data/apologeticsQuestions';
import { APOLOGETICS_SCENARIOS } from '../../data/apologeticsTools';
import { TWENTY_PRINCIPLES } from '../../data/principles';

interface SimulatorPanelProps {
  onJumpToQuestion: (questionId: string) => void;
  onOpenPrinciplesGuide: () => void;
}

const RUBRIC_CHECKS = [
  { id: 'tone', label: 'Gentleness & Empathy (1 Pet 3:15 — no defensiveness or gotcha tone)' },
  { id: 'clarity', label: 'Plain Language Clarity (acknowledged what makes the question genuinely hard)' },
  { id: 'principles', label: '20-Principles Grounding (kept genre, context, and Scripture in view)' },
  { id: 'blindspot', label: 'Avoided Clichés (did not speculate on hidden motives or force false certainty)' },
];

export function SimulatorPanel({
  onJumpToQuestion,
  onOpenPrinciplesGuide,
}: SimulatorPanelProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState(
    APOLOGETICS_SCENARIOS[0]?.id ?? ''
  );
  const [mode, setMode] = useState<'options' | 'draft'>('options');
  const [chosenOptionId, setChosenOptionId] = useState<string | null>(null);
  const [customDraft, setCustomDraft] = useState('');
  const [draftSubmitted, setDraftSubmitted] = useState(false);
  const [checkedRubric, setCheckedRubric] = useState<string[]>([]);
  const [followUpDraft, setFollowUpDraft] = useState('');
  const [showFollowUpGuidance, setShowFollowUpGuidance] = useState(false);

  const scenario =
    APOLOGETICS_SCENARIOS.find((s) => s.id === selectedScenarioId) ??
    APOLOGETICS_SCENARIOS[0];

  function selectScenario(id: string) {
    setSelectedScenarioId(id);
    setChosenOptionId(null);
    setCustomDraft('');
    setDraftSubmitted(false);
    setCheckedRubric([]);
    setFollowUpDraft('');
    setShowFollowUpGuidance(false);
  }

  const chosenOption = scenario?.options.find((o) => o.id === chosenOptionId) ?? null;
  const balancedOption = scenario?.options.find((o) => o.isBalanced) ?? scenario?.options[0];
  const relatedQuestion = scenario
    ? APOLOGETICS_QUESTIONS.find((q) => q.trackId === scenario.trackId)
    : undefined;

  const hasCompletedTurnOne =
    (mode === 'options' && chosenOption !== null) ||
    (mode === 'draft' && draftSubmitted);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Scenario List */}
      <aside className="lg:col-span-4 space-y-2">
        <div className="px-1 pb-1">
          <h2 className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Conversation Scenarios ({APOLOGETICS_SCENARIOS.length})
          </h2>
        </div>

        <div className="space-y-2">
          {APOLOGETICS_SCENARIOS.map((item) => {
            const active = scenario?.id === item.id;
            const trackLabel = APOLOGETICS_TRACKS.find((t) => t.id === item.trackId)?.shortLabel;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectScenario(item.id)}
                className="w-full text-left rounded-xl border p-3.5 space-y-1 transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-surface)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                }}
              >
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {trackLabel} · Principles {item.principleIds.map((p) => `#${p}`).join(', ')}
                </div>
                <div className="text-sm font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right: Interactive Conversation Stage */}
      {scenario && (
        <section
          className="lg:col-span-8 rounded-xl border p-5 sm:p-8 space-y-6"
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
              <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--accent-primary)' }}>
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-semibold">Dialogue &amp; Objection Simulator</span>
              </span>
              <button
                type="button"
                onClick={() => selectScenario(scenario.id)}
                className="inline-flex items-center gap-1 text-xs underline underline-offset-4 cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset Dialogue</span>
              </button>
            </div>

            <h2
              className="font-serif-book text-xl sm:text-2xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {scenario.title}
            </h2>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {scenario.setting}
            </p>

            {/* Skeptic / Friend Opening Statement */}
            <div
              className="rounded-lg border p-4"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <span className="block text-[11px] font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>
                Their Question
              </span>
              <p
                className="font-serif-book text-base sm:text-lg leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                {scenario.initialPrompt}
              </p>
            </div>
          </header>

          {/* Practice Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="inline-flex rounded-lg border p-0.5"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <button
                type="button"
                onClick={() => setMode('options')}
                className="min-h-[34px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: mode === 'options' ? 'var(--bg-surface)' : 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                Compare Response Approaches
              </button>
              <button
                type="button"
                onClick={() => setMode('draft')}
                className="min-h-[34px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: mode === 'draft' ? 'var(--bg-surface)' : 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                Draft Your Own Response
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenPrinciplesGuide}
              className="text-xs underline underline-offset-4 cursor-pointer"
              style={{ color: 'var(--accent-primary)' }}
            >
              20 Principles Reference
            </button>
          </div>

          {/* Mode A: Multiple-Choice Approaches */}
          {mode === 'options' && (
            <div className="space-y-3">
              {scenario.options.map((opt) => {
                const selected = chosenOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChosenOptionId(opt.id)}
                    className="w-full text-left rounded-xl border p-4 space-y-1.5 transition-colors cursor-pointer"
                    style={{
                      backgroundColor: selected ? 'var(--bg-elevated)' : 'var(--bg-canvas)',
                      borderColor: selected ? 'var(--accent-primary)' : 'var(--border-hairline)',
                    }}
                  >
                    <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                      {opt.approachLabel}
                    </div>
                    <p
                      className="font-serif-book text-[15px] leading-relaxed"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {opt.responseText}
                    </p>
                  </button>
                );
              })}

              {chosenOption && (
                <div
                  className="rounded-xl border p-4 sm:p-5 space-y-3"
                  style={{
                    backgroundColor: chosenOption.isBalanced ? 'var(--success-bg)' : 'var(--bg-canvas)',
                    borderColor: chosenOption.isBalanced ? 'var(--success-border)' : 'var(--border-hairline)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className="font-semibold"
                      style={{
                        color: chosenOption.isBalanced ? 'var(--success-fg)' : 'var(--accent-primary)',
                      }}
                    >
                      Feedback: {chosenOption.approachLabel}
                    </span>
                    <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      Principles {chosenOption.principleIds.map((p) => `#${p}`).join(', ')}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    <p>
                      <span className="font-semibold">Clarity: </span>
                      {chosenOption.clarityNote}
                    </p>
                    <p>
                      <span className="font-semibold">Tone &amp; Posture: </span>
                      {chosenOption.toneFeedback}
                    </p>
                    <p>
                      <span className="font-semibold">Blind Spots to Watch: </span>
                      {chosenOption.blindSpots}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mode B: User Custom Draft + Rubric */}
          {mode === 'draft' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="sim-custom-draft"
                  className="block text-xs font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  How would you respond in real life?
                </label>
                <textarea
                  id="sim-custom-draft"
                  rows={4}
                  value={customDraft}
                  onChange={(e) => setCustomDraft(e.target.value)}
                  placeholder="Write a 2–4 sentence response focusing on listening, clarity, and the 20 Principles..."
                  className="w-full rounded-lg border p-3 text-sm leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  Self-Check Coaching Rubric
                </span>
                <div className="space-y-1.5">
                  {RUBRIC_CHECKS.map((item) => {
                    const checked = checkedRubric.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className="flex items-start gap-2.5 text-xs cursor-pointer"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setCheckedRubric((prev) =>
                              checked ? prev.filter((x) => x !== item.id) : [...prev, item.id]
                            )
                          }
                          className="mt-0.5 h-4 w-4 accent-current cursor-pointer"
                        />
                        <span>{item.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                disabled={!customDraft.trim()}
                onClick={() => setDraftSubmitted(true)}
                className="inline-flex min-h-[38px] items-center rounded-lg px-4 py-1.5 text-xs font-semibold cursor-pointer disabled:opacity-40"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-text-on-solid)',
                }}
              >
                Review Against Balanced Model
              </button>

              {draftSubmitted && balancedOption && (
                <div
                  className="rounded-xl border p-4 space-y-2.5"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: 'var(--success-fg)' }}>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Model Comparison ({checkedRubric.length}/4 rubric items checked)</span>
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {balancedOption.principleIds
                        .map((id) => {
                          const p = TWENTY_PRINCIPLES.find((x) => x.id === id);
                          return p ? `#${p.id} ${p.title}` : `#${id}`;
                        })
                        .join(' · ')}
                    </span>
                  </div>
                  <p className="font-serif-book text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    {balancedOption.responseText}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <span className="font-semibold">Key Watch-Out: </span>
                    {balancedOption.blindSpots}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Turn 2: Follow-Up Pushback */}
          {hasCompletedTurnOne && (
            <div
              className="pt-5 border-t space-y-4"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div
                className="rounded-lg border p-4 space-y-1.5"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <span className="block text-[11px] font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  Follow-Up Pushback
                </span>
                <p
                  className="font-serif-book text-base leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {scenario.followUpPushback}
                </p>
              </div>

              <textarea
                rows={2}
                value={followUpDraft}
                onChange={(e) => setFollowUpDraft(e.target.value)}
                placeholder="Optional: sketch how you would answer this follow-up..."
                className="w-full rounded-lg border p-3 text-xs leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowFollowUpGuidance((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center rounded-lg border px-4 py-1.5 text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {showFollowUpGuidance ? 'Hide Follow-Up Guidance' : 'Reveal Follow-Up Guidance'}
                </button>

                {relatedQuestion && (
                  <button
                    type="button"
                    onClick={() => onJumpToQuestion(relatedQuestion.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4 cursor-pointer"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <span>Study Full Track Entry</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {showFollowUpGuidance && (
                <div
                  className="rounded-lg border p-4 text-xs sm:text-[13px] leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    20-Principles Follow-Up Guidance:{' '}
                  </span>
                  {scenario.followUpGuidance}
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
