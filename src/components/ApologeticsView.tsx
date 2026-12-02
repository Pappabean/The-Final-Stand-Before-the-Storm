import { Bookmark, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { APOLOGETICS_QUESTIONS, APOLOGETICS_TRACKS } from '../data/apologeticsQuestions';
import { TWENTY_PRINCIPLES } from '../data/principles';
import {
  ApologeticsFlashcard,
  ApologeticsMasteryLevel,
  ApologeticsQuestion,
  ApologeticsTrackId,
  ApologeticsUserState,
  FlashcardReviewProgress,
  FontSizeOption,
} from '../types/reader';
import { ImportedBibleBooks } from '../utils/localBibleStore';
import { FlashcardsPanel } from './apologetics/FlashcardsPanel';
import { NotebookAndUpdatesPanel } from './apologetics/NotebookAndUpdatesPanel';
import { QuestionDetailPanel } from './apologetics/QuestionDetailPanel';
import { SimulatorPanel } from './apologetics/SimulatorPanel';
import { StudyPathsPanel } from './apologetics/StudyPathsPanel';

interface ApologeticsViewProps {
  bible: ImportedBibleBooks | null;
  apologeticsState: ApologeticsUserState;
  fontSize: FontSizeOption;
  onUpdateApologetics: (partial: Partial<ApologeticsUserState>) => void;
  onToggleBookmark: (questionId: string) => void;
  onSetMastery: (questionId: string, level: ApologeticsMasteryLevel) => void;
  onTogglePathStep: (stepId: string) => void;
  onSaveNote: (questionId: string, note: string, takeaway: string) => void;
  onUpdateFlashcardProgress: (cardId: string, progress: FlashcardReviewProgress) => void;
  onImportPack: (payload: {
    questions?: ApologeticsQuestion[];
    flashcards?: ApologeticsFlashcard[];
    version?: string;
  }) => void;
  onResetCustomPack: () => void;
  onOpenPrinciplesGuide: () => void;
}

const SUB_TABS: { id: ApologeticsUserState['activeSubTab']; label: string }[] = [
  { id: 'bank', label: 'Question Bank' },
  { id: 'paths', label: 'Study Paths' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'simulator', label: 'Dialogue Simulator' },
  { id: 'notebook', label: 'Notebook & Updates' },
];

const MASTERY_LABELS: Record<ApologeticsMasteryLevel, string> = {
  unstarted: 'Studying',
  practicing: 'Practicing',
  mastered: 'Mastered',
};

export function ApologeticsView({
  bible,
  apologeticsState,
  fontSize,
  onUpdateApologetics,
  onToggleBookmark,
  onSetMastery,
  onTogglePathStep,
  onSaveNote,
  onUpdateFlashcardProgress,
  onImportPack,
  onResetCustomPack,
  onOpenPrinciplesGuide,
}: ApologeticsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [principleFilter, setPrincipleFilter] = useState<number | 'all'>('all');

  const allQuestions = useMemo(() => {
    const map = new Map<string, ApologeticsQuestion>();
    for (const q of APOLOGETICS_QUESTIONS) map.set(q.id, q);
    for (const q of apologeticsState.customQuestions) map.set(q.id, q);
    return Array.from(map.values());
  }, [apologeticsState.customQuestions]);

  const filteredQuestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allQuestions.filter((q) => {
      if (apologeticsState.selectedTrack !== 'all' && q.trackId !== apologeticsState.selectedTrack) {
        return false;
      }
      if (principleFilter !== 'all') {
        const usesPrinciple =
          q.principleProofs.some((p) => p.principleId === principleFilter) ||
          q.argumentSteps.some((s) => s.principleIds.includes(principleFilter)) ||
          q.scripturalAnchors.some((a) => a.principleIds.includes(principleFilter));
        if (!usesPrinciple) return false;
      }
      if (!query) return true;
      const haystack = [
        q.question,
        q.shortTitle,
        q.sixtySecondSummary.objectionFraming,
        q.sixtySecondSummary.coreResponse,
        ...q.scripturalAnchors.map((a) => a.label),
        ...(q.videoResources?.flatMap((v) => [v.speaker, v.title, v.channel]) ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [allQuestions, apologeticsState.selectedTrack, principleFilter, searchQuery]);

  const activeQuestion =
    allQuestions.find((q) => q.id === apologeticsState.selectedQuestionId) ??
    filteredQuestions[0] ??
    allQuestions[0];

  const activeTrackMeta =
    apologeticsState.selectedTrack !== 'all'
      ? APOLOGETICS_TRACKS.find((t) => t.id === apologeticsState.selectedTrack)
      : null;

  function jumpToQuestion(questionId: string) {
    onUpdateApologetics({
      activeSubTab: 'bank',
      selectedTrack: 'all',
      selectedQuestionId: questionId,
    });
    setSearchQuery('');
    setPrincipleFilter('all');
  }

  return (
    <div className="space-y-6">
      {/* Header & Sub-Tab Navigation */}
      <header
        className="rounded-xl border p-5 sm:p-6 space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                Apologetics &amp; Hard Questions
              </span>
              <span aria-hidden="true">·</span>
              <span>Grounded in the 20 Principles</span>
              <span aria-hidden="true">·</span>
              <span>1 Peter 3:15 Posture (Gentleness &amp; Honesty)</span>
            </div>
            <h1
              className="font-serif-book text-2xl sm:text-3xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Reasoned Faith Without Soundbites
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Explore layered responses to theology’s hardest objections—with contextual Scripture anchors in LSV, steel-manned pushbacks, intra-tradition perspectives, spaced-repetition cards, and live dialogue practice.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenPrinciplesGuide}
            className="min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap self-start cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--accent-primary)',
            }}
          >
            20 Principles Guide
          </button>
        </div>

        {/* Sub-tab Bar */}
        <nav
          aria-label="Apologetics tools"
          className="flex flex-wrap gap-1.5 pt-2 border-t"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {SUB_TABS.map((tab) => {
            const active = apologeticsState.activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onUpdateApologetics({ activeSubTab: tab.id })}
                aria-current={active ? 'page' : undefined}
                className="min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                  color: active ? 'var(--accent-text-on-solid)' : 'var(--text-primary)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* SUB-TAB 1: Question Bank */}
      {apologeticsState.activeSubTab === 'bank' && (
        <div className="space-y-5">
          {/* Thematic Tracks + Search + Principle Filter */}
          <div
            className="rounded-xl border p-4 sm:p-5 space-y-4"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onUpdateApologetics({ selectedTrack: 'all' })}
                className="min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  backgroundColor:
                    apologeticsState.selectedTrack === 'all' ? 'var(--bg-elevated)' : 'var(--bg-canvas)',
                  borderColor:
                    apologeticsState.selectedTrack === 'all'
                      ? 'var(--accent-primary)'
                      : 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                All Tracks ({allQuestions.length})
              </button>

              {APOLOGETICS_TRACKS.map((track) => {
                const active = apologeticsState.selectedTrack === track.id;
                const count = allQuestions.filter((q) => q.trackId === track.id).length;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onUpdateApologetics({ selectedTrack: track.id as ApologeticsTrackId })}
                    className="min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-canvas)',
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                      color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {track.shortLabel} ({count})
                  </button>
                );
              })}
            </div>

            {activeTrackMeta && (
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {activeTrackMeta.title}:{' '}
                </span>
                {activeTrackMeta.description}
              </p>
            )}

            <div className="grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-7 relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5"
                  style={{ color: 'var(--text-muted)' }}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search objections, Scripture references, or topics..."
                  aria-label="Search apologetics questions"
                  className="min-h-[40px] w-full rounded-lg border pl-9 pr-3 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              <div className="sm:col-span-5">
                <select
                  aria-label="Filter by interpretation principle"
                  value={principleFilter === 'all' ? 'all' : String(principleFilter)}
                  onChange={(e) =>
                    setPrincipleFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                  }
                  className="min-h-[40px] w-full rounded-lg border px-3 text-xs cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <option value="all">Filter by Any of the 20 Principles</option>
                  {TWENTY_PRINCIPLES.map((p) => (
                    <option key={p.id} value={p.id}>
                      Principle {p.id}: {p.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Two-Column Question Bank Workspace */}
          {filteredQuestions.length === 0 ? (
            <div
              className="rounded-xl border p-8 text-center space-y-3"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                No questions match those filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  onUpdateApologetics({ selectedTrack: 'all' });
                  setSearchQuery('');
                  setPrincipleFilter('all');
                }}
                className="min-h-[36px] rounded-lg border px-4 py-1.5 text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-12 items-start">
              {/* Left: Question Index */}
              <aside className="lg:col-span-4 space-y-2">
                <div className="px-1 text-xs font-semibold tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  Showing {filteredQuestions.length} question{filteredQuestions.length === 1 ? '' : 's'}
                </div>

                <div className="space-y-2 max-h-[680px] overflow-y-auto pr-0.5">
                  {filteredQuestions.map((q) => {
                    const selected = activeQuestion?.id === q.id;
                    const isBm = apologeticsState.bookmarkedIds.includes(q.id);
                    const mastery = apologeticsState.masteryMap[q.id] ?? 'unstarted';
                    const trackShort =
                      APOLOGETICS_TRACKS.find((t) => t.id === q.trackId)?.shortLabel ?? '';

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => onUpdateApologetics({ selectedQuestionId: q.id })}
                        className="w-full text-left rounded-xl border p-3.5 space-y-1 transition-colors cursor-pointer"
                        style={{
                          backgroundColor: selected ? 'var(--bg-surface)' : 'var(--bg-canvas)',
                          borderColor: selected ? 'var(--accent-primary)' : 'var(--border-hairline)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span style={{ color: 'var(--text-muted)' }}>
                            {trackShort} · {MASTERY_LABELS[mastery]}
                          </span>
                          {isBm && (
                            <Bookmark
                              className="h-3 w-3 shrink-0"
                              style={{ color: 'var(--accent-primary)' }}
                              aria-label="Bookmarked"
                            />
                          )}
                        </div>
                        <div
                          className="text-sm font-semibold leading-snug"
                          style={{ color: selected ? 'var(--accent-primary)' : 'var(--text-primary)' }}
                        >
                          {q.shortTitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>

              {/* Right: Layered Answer Viewer */}
              <div className="lg:col-span-8">
                {activeQuestion && (
                  <QuestionDetailPanel
                    question={activeQuestion}
                    bible={bible}
                    fontSize={fontSize}
                    isBookmarked={apologeticsState.bookmarkedIds.includes(activeQuestion.id)}
                    masteryLevel={apologeticsState.masteryMap[activeQuestion.id] ?? 'unstarted'}
                    noteEntry={apologeticsState.notesMap[activeQuestion.id]}
                    onToggleBookmark={onToggleBookmark}
                    onSetMastery={onSetMastery}
                    onSaveNote={onSaveNote}
                    onOpenPrinciplesGuide={onOpenPrinciplesGuide}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: Guided Study Paths */}
      {apologeticsState.activeSubTab === 'paths' && (
        <StudyPathsPanel
          completedStepIds={apologeticsState.completedPathStepIds}
          notesMap={apologeticsState.notesMap}
          onToggleStep={onTogglePathStep}
          onSaveNote={onSaveNote}
          onJumpToQuestion={jumpToQuestion}
          onOpenPrinciplesGuide={onOpenPrinciplesGuide}
        />
      )}

      {/* SUB-TAB 3: Flashcards & Spaced Repetition */}
      {apologeticsState.activeSubTab === 'flashcards' && (
        <FlashcardsPanel
          customFlashcards={apologeticsState.customFlashcards}
          progressMap={apologeticsState.flashcardProgress}
          bible={bible}
          onUpdateProgress={onUpdateFlashcardProgress}
          onOpenPrinciplesGuide={onOpenPrinciplesGuide}
        />
      )}

      {/* SUB-TAB 4: Scenario / Objection Simulator */}
      {apologeticsState.activeSubTab === 'simulator' && (
        <SimulatorPanel
          onJumpToQuestion={jumpToQuestion}
          onOpenPrinciplesGuide={onOpenPrinciplesGuide}
        />
      )}

      {/* SUB-TAB 5: Personal Study Notebook & Central Updates */}
      {apologeticsState.activeSubTab === 'notebook' && (
        <NotebookAndUpdatesPanel
          allQuestions={allQuestions}
          bookmarkedIds={apologeticsState.bookmarkedIds}
          masteryMap={apologeticsState.masteryMap}
          notesMap={apologeticsState.notesMap}
          customPackVersion={apologeticsState.customPackVersion}
          customQuestionCount={apologeticsState.customQuestions.length}
          customFlashcardCount={apologeticsState.customFlashcards.length}
          onJumpToQuestion={jumpToQuestion}
          onToggleBookmark={onToggleBookmark}
          onSaveNote={onSaveNote}
          onImportPack={onImportPack}
          onResetCustomPack={onResetCustomPack}
        />
      )}
    </div>
  );
}
