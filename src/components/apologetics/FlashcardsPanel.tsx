import { BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { APOLOGETICS_TRACKS } from '../../data/apologeticsQuestions';
import { APOLOGETICS_FLASHCARDS } from '../../data/apologeticsTools';
import { TWENTY_PRINCIPLES } from '../../data/principles';
import {
  ApologeticsCardCategory,
  ApologeticsFlashcard,
  FlashcardReviewProgress,
} from '../../types/reader';
import { ImportedBibleBooks } from '../../utils/localBibleStore';
import { ContextualScriptureBox } from './ContextualScriptureBox';

interface FlashcardsPanelProps {
  customFlashcards: ApologeticsFlashcard[];
  progressMap: Record<string, FlashcardReviewProgress>;
  bible: ImportedBibleBooks | null;
  onUpdateProgress: (cardId: string, progress: FlashcardReviewProgress) => void;
  onOpenPrinciplesGuide: () => void;
}

const CATEGORIES: ('All' | ApologeticsCardCategory)[] = [
  'All',
  'Core Objection',
  'Key Term',
  'Logical Fallacy',
  'Anchor Passage',
];

type Sm2Grade = 'again' | 'hard' | 'good' | 'easy';

function computeNextSm2(
  prev: FlashcardReviewProgress | undefined,
  grade: Sm2Grade,
  now: number
): FlashcardReviewProgress {
  const quality = grade === 'again' ? 1 : grade === 'hard' ? 3 : grade === 'good' ? 4 : 5;
  let repetitions = prev?.repetitions ?? 0;
  let easeFactor = prev?.easeFactor ?? 2.5;
  let intervalDays = prev?.intervalDays ?? 0;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 0;
  } else {
    if (repetitions === 0) {
      intervalDays = 1;
    } else if (repetitions === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * easeFactor);
    }
    repetitions += 1;
  }

  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );

  const nextMs =
    grade === 'again'
      ? now + 1000 * 60 * 10
      : now + intervalDays * 24 * 60 * 60 * 1000;

  return {
    repetitions,
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReviewAt: nextMs,
    lastReviewedAt: now,
  };
}

export function FlashcardsPanel({
  customFlashcards,
  progressMap,
  bible,
  onUpdateProgress,
  onOpenPrinciplesGuide,
}: FlashcardsPanelProps) {
  const [category, setCategory] = useState<'All' | ApologeticsCardCategory>('All');
  const [queueMode, setQueueMode] = useState<'due' | 'all'>('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showAnchorContext, setShowAnchorContext] = useState(false);

  const allCards = useMemo(() => {
    const map = new Map<string, ApologeticsFlashcard>();
    for (const c of APOLOGETICS_FLASHCARDS) map.set(c.id, c);
    for (const c of customFlashcards) map.set(c.id, c);
    return Array.from(map.values());
  }, [customFlashcards]);

  const now = Date.now();

  const stats = useMemo(() => {
    let due = 0;
    let reviewed = 0;
    let mastered = 0;
    for (const c of allCards) {
      const p = progressMap[c.id];
      if (!p || p.nextReviewAt <= now) due++;
      if (p && p.lastReviewedAt > 0) reviewed++;
      if (p && p.repetitions >= 2 && p.intervalDays >= 6) mastered++;
    }
    return { total: allCards.length, due, reviewed, mastered };
  }, [allCards, progressMap, now]);

  const filteredDeck = useMemo(() => {
    return allCards.filter((card) => {
      if (category !== 'All' && card.category !== category) return false;
      if (queueMode === 'due') {
        const p = progressMap[card.id];
        return !p || p.nextReviewAt <= now;
      }
      return true;
    });
  }, [allCards, category, queueMode, progressMap, now]);

  const safeIndex = filteredDeck.length > 0 ? Math.min(cardIndex, filteredDeck.length - 1) : 0;
  const currentCard = filteredDeck[safeIndex];
  const currentProgress = currentCard ? progressMap[currentCard.id] : undefined;

  function handleSelectFilter(nextCategory: 'All' | ApologeticsCardCategory, nextMode: 'due' | 'all') {
    setCategory(nextCategory);
    setQueueMode(nextMode);
    setCardIndex(0);
    setFlipped(false);
    setShowAnchorContext(false);
  }

  function handleGrade(grade: Sm2Grade) {
    if (!currentCard) return;
    const nextProgress = computeNextSm2(currentProgress, grade, Date.now());
    onUpdateProgress(currentCard.id, nextProgress);
    setFlipped(false);
    setShowAnchorContext(false);
    if (filteredDeck.length > 1) {
      setCardIndex((prev) => (prev + 1) % filteredDeck.length);
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls & Spaced Repetition Summary */}
      <div
        className="rounded-xl border p-4 sm:p-5 space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs space-y-0.5">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Active Recall &amp; Spaced Repetition Deck
            </h2>
            <p className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {stats.due} due now · {stats.reviewed}/{stats.total} reviewed · {stats.mastered} long-term mastered
            </p>
          </div>

          <div
            className="inline-flex rounded-lg border p-0.5 self-start sm:self-auto"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <button
              type="button"
              onClick={() => handleSelectFilter(category, 'all')}
              className="min-h-[34px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: queueMode === 'all' ? 'var(--bg-surface)' : 'transparent',
                color: 'var(--text-primary)',
              }}
            >
              All Cards ({allCards.length})
            </button>
            <button
              type="button"
              onClick={() => handleSelectFilter(category, 'due')}
              className="min-h-[34px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: queueMode === 'due' ? 'var(--bg-surface)' : 'transparent',
                color: 'var(--text-primary)',
              }}
            >
              Due Queue ({stats.due})
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectFilter(cat, queueMode)}
                className="min-h-[34px] rounded-lg border px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                  color: active ? 'var(--accent-text-on-solid)' : 'var(--text-secondary)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Card Stage */}
      {!currentCard ? (
        <div
          className="rounded-xl border p-8 text-center space-y-3"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <p className="font-serif-book text-lg font-medium" style={{ color: 'var(--text-primary)' }}>
            All due cards in this category are caught up.
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            Switch to “All Cards” above to review any term, fallacy, objection, or anchor passage manually.
          </p>
          <button
            type="button"
            onClick={() => handleSelectFilter(category, 'all')}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-4 py-1.5 text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Browse All Cards</span>
          </button>
        </div>
      ) : (
        <div
          className="rounded-xl border p-6 sm:p-8 space-y-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {/* Card Header Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2" style={{ color: 'var(--text-muted)' }}>
              <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                {currentCard.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {APOLOGETICS_TRACKS.find((t) => t.id === currentCard.trackId)?.shortLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Card {safeIndex + 1} of {filteredDeck.length}
              </span>
            </div>

            {currentProgress && (
              <span className="tabular-nums text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Current interval: {currentProgress.intervalDays}d · Ease {currentProgress.easeFactor}
              </span>
            )}
          </div>

          {/* Prompt / Front */}
          <div className="space-y-4">
            <h3
              className="font-serif-book text-lg sm:text-2xl font-semibold leading-snug"
              style={{ color: 'var(--text-primary)' }}
            >
              {currentCard.front}
            </h3>

            {!flipped ? (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="inline-flex min-h-[42px] items-center rounded-lg px-5 py-2 text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-text-on-solid)',
                  }}
                >
                  Reveal Answer &amp; 20-Principles Proof
                </button>
              </div>
            ) : (
              <div
                className="pt-5 border-t space-y-5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <p
                  className="font-serif-book text-base sm:text-lg leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {currentCard.back}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Principles:{' '}
                    {currentCard.principleIds
                      .map((pid) => {
                        const p = TWENTY_PRINCIPLES.find((item) => item.id === pid);
                        return p ? `#${p.id} ${p.title}` : `#${pid}`;
                      })
                      .join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenPrinciplesGuide}
                    className="underline underline-offset-4 cursor-pointer"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    20 Principles Guide
                  </button>
                </div>

                {currentCard.anchorRef && (
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setShowAnchorContext((prev) => !prev)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {showAnchorContext
                          ? `Hide ${currentCard.anchorRef.label}`
                          : `Inspect ${currentCard.anchorRef.label} in Context`}
                      </span>
                    </button>

                    {showAnchorContext && (
                      <ContextualScriptureBox
                        anchor={{
                          label: currentCard.anchorRef.label,
                          bookId: currentCard.anchorRef.bookId,
                          bookName: currentCard.anchorRef.label.split(/\s+\d/)[0] ?? '',
                          chapter: currentCard.anchorRef.chapter,
                          startVerse: currentCard.anchorRef.startVerse,
                          endVerse: currentCard.anchorRef.endVerse,
                          contextExplanation: currentCard.back,
                          principleIds: currentCard.principleIds,
                        }}
                        bible={bible}
                        onClose={() => setShowAnchorContext(false)}
                        onOpenPrinciplesGuide={onOpenPrinciplesGuide}
                      />
                    )}
                  </div>
                )}

                {/* SM-2 Rating Controls */}
                <div
                  className="pt-4 border-t space-y-2"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <span className="block text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    Rate your recall to schedule next review:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => handleGrade('again')}
                      className="min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Again (10m)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGrade('hard')}
                      className="min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Hard (1d)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGrade('good')}
                      className="min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--accent-primary)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      Good ({currentProgress && currentProgress.repetitions >= 1 ? `${Math.max(6, Math.round(currentProgress.intervalDays * currentProgress.easeFactor))}d` : '1d'})
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGrade('easy')}
                      className="min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: 'var(--accent-text-on-solid)',
                      }}
                    >
                      Easy
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Simple Previous / Next Navigation */}
          <div
            className="pt-4 border-t flex items-center justify-between gap-2"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <button
              type="button"
              onClick={() => {
                setCardIndex((prev) => (prev - 1 + filteredDeck.length) % filteredDeck.length);
                setFlipped(false);
                setShowAnchorContext(false);
              }}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-3 py-1 text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCardIndex((prev) => (prev + 1) % filteredDeck.length);
                setFlipped(false);
                setShowAnchorContext(false);
              }}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-3 py-1 text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <span>Next Card</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
