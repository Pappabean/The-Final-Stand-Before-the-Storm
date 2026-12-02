import { ArrowRight, Bookmark, CheckCircle2, Download, Globe, RotateCcw, Upload } from 'lucide-react';
import { ChangeEvent, useMemo, useState } from 'react';
import { APOLOGETICS_TRACKS } from '../../data/apologeticsQuestions';
import {
  ApologeticsFlashcard,
  ApologeticsMasteryLevel,
  ApologeticsNoteEntry,
  ApologeticsQuestion,
} from '../../types/reader';

interface NotebookAndUpdatesPanelProps {
  allQuestions: ApologeticsQuestion[];
  bookmarkedIds: string[];
  masteryMap: Record<string, ApologeticsMasteryLevel>;
  notesMap: Record<string, ApologeticsNoteEntry>;
  customPackVersion?: string;
  customQuestionCount: number;
  customFlashcardCount: number;
  onJumpToQuestion: (questionId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onSaveNote: (questionId: string, note: string, takeaway: string) => void;
  onImportPack: (payload: {
    questions?: ApologeticsQuestion[];
    flashcards?: ApologeticsFlashcard[];
    version?: string;
  }) => void;
  onResetCustomPack: () => void;
}

type NotebookFilter = 'all' | 'bookmarked' | 'notes' | 'mastered';

export function NotebookAndUpdatesPanel({
  allQuestions,
  bookmarkedIds,
  masteryMap,
  notesMap,
  customPackVersion,
  customQuestionCount,
  customFlashcardCount,
  onJumpToQuestion,
  onToggleBookmark,
  onSaveNote,
  onImportPack,
  onResetCustomPack,
}: NotebookAndUpdatesPanelProps) {
  const [filter, setFilter] = useState<NotebookFilter>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTakeaway, setEditTakeaway] = useState('');
  const [editNote, setEditNote] = useState('');

  const [packText, setPackText] = useState('');
  const [remoteUrl, setRemoteUrl] = useState('');
  const [isFetchingUrl, setIsFetchingUrl] = useState(false);
  const [packStatus, setPackStatus] = useState<{ type: 'ok' | 'err'; message: string } | null>(
    null
  );

  const trackMastery = useMemo(() => {
    return APOLOGETICS_TRACKS.map((track) => {
      const qs = allQuestions.filter((q) => q.trackId === track.id);
      const mastered = qs.filter((q) => masteryMap[q.id] === 'mastered').length;
      const practicing = qs.filter((q) => masteryMap[q.id] === 'practicing').length;
      return { track, total: qs.length, mastered, practicing };
    });
  }, [allQuestions, masteryMap]);

  const notebookEntries = useMemo(() => {
    return allQuestions.filter((q) => {
      const isBm = bookmarkedIds.includes(q.id);
      const note = notesMap[q.id];
      const hasNote = Boolean(note && (note.note.trim() || note.highlightedTakeaway.trim()));
      const isMastered = masteryMap[q.id] === 'mastered';

      if (filter === 'bookmarked') return isBm;
      if (filter === 'notes') return hasNote;
      if (filter === 'mastered') return isMastered;
      return isBm || hasNote || isMastered || masteryMap[q.id] === 'practicing';
    });
  }, [allQuestions, bookmarkedIds, notesMap, masteryMap, filter]);

  function validateAndApplyPack(rawJson: string) {
    try {
      const parsed = JSON.parse(rawJson) as {
        version?: string;
        questions?: ApologeticsQuestion[];
        flashcards?: ApologeticsFlashcard[];
      };

      const hasQuestions = Array.isArray(parsed.questions) && parsed.questions.length > 0;
      const hasFlashcards = Array.isArray(parsed.flashcards) && parsed.flashcards.length > 0;

      if (!hasQuestions && !hasFlashcards) {
        setPackStatus({
          type: 'err',
          message:
            'JSON must contain a non-empty "questions" array and/or "flashcards" array matching the schema.',
        });
        return;
      }

      if (hasQuestions) {
        for (const q of parsed.questions!) {
          if (!q.id || !q.trackId || !q.question || !q.sixtySecondSummary) {
            setPackStatus({
              type: 'err',
              message: `Question "${q.id ?? 'unknown'}" is missing required fields (id, trackId, question, sixtySecondSummary).`,
            });
            return;
          }
        }
      }

      onImportPack({
        questions: parsed.questions,
        flashcards: parsed.flashcards,
        version: typeof parsed.version === 'string' ? parsed.version : undefined,
      });

      setPackStatus({
        type: 'ok',
        message: `Loaded pack (${parsed.questions?.length ?? 0} questions, ${parsed.flashcards?.length ?? 0} flashcards).`,
      });
    } catch (err) {
      setPackStatus({
        type: 'err',
        message: err instanceof Error ? `Invalid JSON: ${err.message}` : 'Invalid JSON payload.',
      });
    }
  }

  function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      setPackText(content);
      validateAndApplyPack(content);
    };
    reader.readAsText(file);
  }

  async function handleFetchCentralUrl() {
    if (!remoteUrl.trim()) return;
    setIsFetchingUrl(true);
    setPackStatus(null);
    try {
      const res = await fetch(remoteUrl.trim());
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      setPackText(text);
      validateAndApplyPack(text);
    } catch (err) {
      setPackStatus({
        type: 'err',
        message:
          err instanceof Error
            ? `Could not fetch pack: ${err.message}`
            : 'Could not fetch JSON pack.',
      });
    } finally {
      setIsFetchingUrl(false);
    }
  }

  function handleDownloadSchemaSample() {
    const sample = {
      version: new Date().toISOString().slice(0, 10),
      questions: allQuestions.slice(0, 1),
      flashcards: [],
    };
    const blob = new Blob([JSON.stringify(sample, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'apologetics-pack-template.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      {/* 1. Mastery Summary Across Tracks */}
      <section
        className="rounded-xl border p-5 sm:p-6 space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Personal Mastery &amp; Track Progress
          </h2>
          <span className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {bookmarkedIds.length} bookmarked · {Object.keys(notesMap).length} notes saved
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {trackMastery.map(({ track, total, mastered, practicing }) => {
            const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
            return (
              <div
                key={track.id}
                className="rounded-lg border p-3.5 space-y-2"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="text-xs font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {track.shortLabel}
                </div>
                <div className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {mastered}/{total} mastered · {practicing} practicing
                </div>
                <div
                  className="h-1 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: 'var(--bg-elevated)' }}
                >
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: 'var(--accent-primary)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Personal Notebook Entries */}
      <section
        className="rounded-xl border p-5 sm:p-6 space-y-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Study Notebook (Bookmarks, Key Takeaways &amp; Notes)
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'Active Study' },
                { id: 'bookmarked', label: 'Bookmarked' },
                { id: 'notes', label: 'Notes & Takeaways' },
                { id: 'mastered', label: 'Mastered' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className="min-h-[34px] rounded-lg border px-3 py-1 text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-hairline)',
                    color: active ? 'var(--accent-text-on-solid)' : 'var(--text-secondary)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {notebookEntries.length === 0 ? (
          <p className="text-xs leading-relaxed py-4" style={{ color: 'var(--text-secondary)' }}>
            No entries match this filter yet. Bookmark a question, mark it Practicing/Mastered, or write a takeaway inside any Question Bank or Study Path item to build your personal notebook.
          </p>
        ) : (
          <div className="space-y-3">
            {notebookEntries.map((q) => {
              const note = notesMap[q.id];
              const isBm = bookmarkedIds.includes(q.id);
              const mastery = masteryMap[q.id] ?? 'unstarted';
              const isEditing = editingId === q.id;

              return (
                <div
                  key={q.id}
                  className="rounded-xl border p-4 space-y-2.5"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span style={{ color: 'var(--text-muted)' }}>
                      {APOLOGETICS_TRACKS.find((t) => t.id === q.trackId)?.shortLabel} · Mastery:{' '}
                      <span style={{ color: 'var(--text-primary)' }}>{mastery}</span>
                      {note?.updatedAt && ` · Saved ${note.updatedAt}`}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(q.id)}
                        className="inline-flex items-center gap-1 cursor-pointer"
                        style={{ color: isBm ? 'var(--accent-primary)' : 'var(--text-muted)' }}
                      >
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isBm ? 'Bookmarked' : 'Bookmark'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (isEditing) {
                            setEditingId(null);
                          } else {
                            setEditingId(q.id);
                            setEditTakeaway(note?.highlightedTakeaway ?? '');
                            setEditNote(note?.note ?? '');
                          }
                        }}
                        className="underline underline-offset-4 cursor-pointer"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {isEditing ? 'Cancel' : 'Edit Note'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onJumpToQuestion(q.id)}
                        className="inline-flex items-center gap-1 font-medium cursor-pointer"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <span>Open</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-serif-book text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {q.question}
                  </h3>

                  {!isEditing ? (
                    <>
                      {note?.highlightedTakeaway && (
                        <p className="text-xs leading-relaxed" style={{ color: 'var(--accent-primary)' }}>
                          <span className="font-semibold">Highlighted Takeaway: </span>
                          {note.highlightedTakeaway}
                        </p>
                      )}
                      {note?.note && (
                        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {note.note}
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="space-y-2 pt-1">
                      <input
                        type="text"
                        value={editTakeaway}
                        onChange={(e) => setEditTakeaway(e.target.value)}
                        placeholder="Highlighted takeaway..."
                        className="min-h-[36px] w-full rounded-lg border px-3 py-1.5 text-xs"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-primary)',
                        }}
                      />
                      <textarea
                        rows={3}
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        placeholder="Personal notes..."
                        className="w-full rounded-lg border p-3 text-xs leading-relaxed"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-primary)',
                        }}
                      />
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            onSaveNote(q.id, editNote, editTakeaway);
                            setEditingId(null);
                          }}
                          className="min-h-[34px] rounded-lg px-4 py-1 text-xs font-semibold cursor-pointer"
                          style={{
                            backgroundColor: 'var(--accent-primary)',
                            color: 'var(--accent-text-on-solid)',
                          }}
                        >
                          Save Changes
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. Transparent Sourcing & Central JSON Content Updates */}
      <section
        className="rounded-xl border p-5 sm:p-6 space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Central Content Updates (No App Rebuild Required)
            </h2>
            <p className="text-xs leading-relaxed mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              Load updated Apologetics Question Bank entries or Flashcard packs via JSON file, pasted pack, or a central feed URL. Custom entries merge cleanly by question/card ID.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadSchemaSample}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap self-start cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Pack Schema JSON</span>
          </button>
        </div>

        {(customQuestionCount > 0 || customFlashcardCount > 0) && (
          <div
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-xs"
            style={{
              backgroundColor: 'var(--success-bg)',
              borderColor: 'var(--success-border)',
              color: 'var(--success-fg)',
            }}
          >
            <span>
              Active Custom Pack ({customPackVersion ?? 'local'}): {customQuestionCount} questions ·{' '}
              {customFlashcardCount} flashcards merged
            </span>
            <button
              type="button"
              onClick={onResetCustomPack}
              className="inline-flex items-center gap-1 font-semibold underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Restore Built-in Pack</span>
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <label
            className="flex min-h-[42px] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Upload Apologetics Pack (.json)</span>
            <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="hidden" />
          </label>

          <div className="flex gap-2">
            <input
              type="url"
              value={remoteUrl}
              onChange={(e) => setRemoteUrl(e.target.value)}
              placeholder="Optional central pack JSON URL (https://...)"
              className="min-h-[42px] flex-1 rounded-lg border px-3 text-xs"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            />
            <button
              type="button"
              disabled={!remoteUrl.trim() || isFetchingUrl}
              onClick={handleFetchCentralUrl}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3.5 text-xs font-medium whitespace-nowrap cursor-pointer disabled:opacity-40"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isFetchingUrl ? 'Loading...' : 'Fetch URL'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <textarea
            rows={4}
            value={packText}
            onChange={(e) => setPackText(e.target.value)}
            placeholder='Paste JSON pack: { "version": "2026-12", "questions": [...], "flashcards": [...] }'
            className="w-full rounded-lg border p-3 font-mono text-xs"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            {packStatus ? (
              <span
                className="inline-flex items-center gap-1.5 text-xs"
                style={{
                  color: packStatus.type === 'ok' ? 'var(--success-fg)' : 'var(--accent-primary)',
                }}
              >
                {packStatus.type === 'ok' && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{packStatus.message}</span>
              </span>
            ) : (
              <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Stored locally in your browser; zero accounts or automatic background network requests.
              </span>
            )}

            <button
              type="button"
              disabled={!packText.trim()}
              onClick={() => validateAndApplyPack(packText)}
              className="min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold cursor-pointer disabled:opacity-40"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-text-on-solid)',
              }}
            >
              Apply JSON Pack
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
