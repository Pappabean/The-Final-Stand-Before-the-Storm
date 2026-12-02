import { ArrowRight, Check, Download, FileText, RotateCcw, ShieldCheck, Trash2, Upload } from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import { BIBLE_BOOKS } from '../data/bibleCanon';
import { ContinuousDayEntry, DailyReadingEntry, ScriptureNoteEntry, VerseHighlightColor } from '../types/reader';
import { ImportedBibleBooks } from '../utils/localBibleStore';
import {
  parseVerseParagraphs,
  toContinuousProseParagraphs,
  validateAndParseImportJson,
} from '../utils/textParser';

interface ImportViewProps {
  activeTranslation?: string;
  hasImportedFullBible: boolean;
  hasImportedDaily: boolean;
  importedContinuousCount: number;
  verseHighlights: Record<string, VerseHighlightColor>;
  scriptureNotes: Record<string, ScriptureNoteEntry>;
  onImportPayload: (payload: {
    daily?: DailyReadingEntry[];
    continuous?: Record<number, ContinuousDayEntry>;
    fullBible?: ImportedBibleBooks;
  }) => void;
  onResetImports: () => void;
  onExportBackup: () => string;
  onRestoreBackup: (rawJson: string) => void;
  onDeleteScriptureNote: (refKey: string) => void;
  onJumpToChapter: (bookId: string, chapter: number) => void;
}

const SAMPLE_TEMPLATE = {
  dailyReadings: [
    {
      id: 'custom-daily-1',
      dayNumber: 1,
      title: 'Custom Local Daily Passage',
      reference: 'Psalm 1:1–6',
      genre: 'Wisdom Psalm',
      covenantEra: 'Torah & Worship',
      text: '1 Happy are those who do not follow the advice of the wicked...\n2 Their delight is in the law of the Lord...',
    },
  ],
  continuousDays: [
    {
      day: 1,
      title: 'In the Beginning',
      reference: 'Genesis 1–4',
      era: 'Creation, Fall & Patriarchs',
      genre: 'Primeval Narrative',
      covenantContext: 'Edenic Covenant',
      text: '1:1 Paste full text here with or without verse numbers.\n1:2 Verse and chapter markers are automatically stripped in 90-Day Continuous mode so you read pure flowing prose.',
    },
  ],
};

export function ImportView({
  activeTranslation,
  hasImportedFullBible,
  hasImportedDaily,
  importedContinuousCount,
  verseHighlights,
  scriptureNotes,
  onImportPayload,
  onResetImports,
  onExportBackup,
  onRestoreBackup,
  onDeleteScriptureNote,
  onJumpToChapter,
}: ImportViewProps) {
  const [mode, setMode] = useState<'json' | 'plaintext'>('json');
  const [jsonInput, setJsonInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Plain-text quick loader fields
  const [plainTarget, setPlainTarget] = useState<'continuous' | 'daily'>('continuous');
  const [plainDay, setPlainDay] = useState(1);
  const [plainTitle, setPlainTitle] = useState('');
  const [plainReference, setPlainReference] = useState('');
  const [plainText, setPlainText] = useState('');

  function handleJsonSubmit() {
    setStatusMessage(null);
    if (!jsonInput.trim()) {
      setStatusMessage({ type: 'error', text: 'Paste JSON content or choose a .json file first.' });
      return;
    }
    try {
      const parsed = validateAndParseImportJson(jsonInput);
      onImportPayload({
        daily: parsed.daily,
        continuous: parsed.continuous,
        fullBible: parsed.fullBible,
      });
      setStatusMessage({ type: 'success', text: parsed.summary });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to parse JSON input.',
      });
    }
  }

  function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMessage(null);

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      if (file.name.toLowerCase().endsWith('.json')) {
        setMode('json');
        setJsonInput(content);
        try {
          const parsed = validateAndParseImportJson(content);
          onImportPayload({
            daily: parsed.daily,
            continuous: parsed.continuous,
            fullBible: parsed.fullBible,
          });
          setStatusMessage({ type: 'success', text: `${file.name}: ${parsed.summary}` });
        } catch (err) {
          setStatusMessage({
            type: 'error',
            text: err instanceof Error ? err.message : 'Invalid JSON structure in file.',
          });
        }
      } else {
        setMode('plaintext');
        setPlainText(content);
        if (!plainTitle) {
          setPlainTitle(file.name.replace(/\.[^.]+$/, ''));
        }
        setStatusMessage({
          type: 'success',
          text: `Loaded "${file.name}" into the plain-text editor. Choose a destination and save.`,
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function handlePlainTextSave() {
    setStatusMessage(null);
    if (!plainText.trim()) {
      setStatusMessage({ type: 'error', text: 'Paste or upload Scripture text first.' });
      return;
    }

    if (plainTarget === 'continuous') {
      const proseParagraphs = toContinuousProseParagraphs(plainText);
      if (proseParagraphs.length === 0) {
        setStatusMessage({ type: 'error', text: 'No readable text paragraphs found.' });
        return;
      }
      const day = Math.min(90, Math.max(1, plainDay));
      const entry: ContinuousDayEntry = {
        day,
        title: plainTitle.trim() || `Day ${day} Reading`,
        reference: plainReference.trim() || `Imported Day ${day}`,
        era: 'Custom Local Import',
        genre: 'Continuous Prose',
        covenantContext: 'Canonical Reading',
        proseParagraphs,
        notes: {
          ancientWorldAndSetting:
            'Locally imported text. Consider the ancient cultural, political, and historical setting behind these chapters.',
          genreAndIntent:
            'Rendered continuously without verse or chapter numbers so arguments and narratives flow intact (Principle 7).',
          languagesAndDevices:
            'Observe repeated words, contrasts, and literary structures across paragraphs.',
          canonicalAndCovenant:
            'Trace intertextual allusions and covenantal themes linking this section to the whole canon.',
          textualAndTranslation:
            'Loaded locally into browser storage. Never leaves your device.',
          principleIds: [1, 3, 7, 8, 19],
        },
        isSample: false,
      };
      onImportPayload({ continuous: { [day]: entry } });
      setStatusMessage({
        type: 'success',
        text: `Saved continuous prose for 90-Day Day ${day} (verse and chapter numbers automatically stripped).`,
      });
    } else {
      const paragraphs = parseVerseParagraphs(plainText);
      if (paragraphs.length === 0) {
        setStatusMessage({ type: 'error', text: 'No readable text paragraphs found.' });
        return;
      }
      const entry: DailyReadingEntry = {
        id: `imported-daily-${Date.now()}`,
        dayNumber: 1,
        title: plainTitle.trim() || 'Imported Daily Reading',
        reference: plainReference.trim() || 'Local Import',
        genre: 'Locally Loaded Passage',
        covenantEra: 'Canonical Reading',
        paragraphs,
        notes: {
          ancientWorldAndSetting:
            'Locally imported passage. Reflect on the ancient world and original audience.',
          genreAndIntent:
            'Consider the literary genre and authorial intent of this passage.',
          languagesAndDevices:
            'Look for parallel phrasing, key conjunctions, and structural framing.',
          canonicalAndCovenant:
            'Read in light of the broader covenantal and canonical witness.',
          textualAndTranslation:
            'Loaded locally into browser storage.',
          principleIds: [1, 3, 5, 8, 19],
        },
        isSample: false,
      };
      onImportPayload({ daily: [entry] });
      setStatusMessage({
        type: 'success',
        text: 'Saved Daily Reading passage to local storage.',
      });
    }
  }

  function handleDownloadTemplate() {
    const blob = new Blob([JSON.stringify(SAMPLE_TEMPLATE, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nrsvue-reader-template.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div
        className="pb-5 border-b space-y-3"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
          Local Data Management
        </span>
        <h1
          className="font-serif-book text-2xl sm:text-3xl font-semibold tracking-tight text-balance"
          style={{ color: 'var(--text-primary)' }}
        >
          Import Local Scripture Text
        </h1>
        <p className="text-sm leading-relaxed max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
          The complete 66-book <strong>Literal Standard Version (LSV, CC BY-SA 4.0)</strong> is built in word-for-word. Use this page anytime to load an optional custom Bible JSON (automatically divided across all 90 days in continuous book prose) or individual plain-text passages privately inside your browser.
        </p>

        {/* Current Data Status */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs"
          style={{ color: 'var(--text-secondary)' }}
        >
          <div className="flex flex-wrap items-center gap-2 tabular-nums">
            <span>
              Active Bible: {hasImportedFullBible ? `${activeTranslation ?? 'Custom JSON'} (Local import)` : activeTranslation ?? 'Literal Standard Version (LSV)'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Daily Reading: {hasImportedDaily ? 'Custom local passages' : 'Built-in LSV'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              90-Day Overrides: {importedContinuousCount} of 90 days
            </span>
          </div>

          {(hasImportedFullBible || hasImportedDaily || importedContinuousCount > 0) && (
            <button
              type="button"
              onClick={() => {
                onResetImports();
                setStatusMessage({
                  type: 'success',
                  text: 'Restored built-in Literal Standard Version (LSV) text.',
                });
              }}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restore Built-in LSV</span>
            </button>
          )}
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className="rounded-xl border px-4 py-3 text-sm flex items-center gap-2"
          style={{
            backgroundColor:
              statusMessage.type === 'success' ? 'var(--success-bg)' : 'var(--bg-elevated)',
            borderColor:
              statusMessage.type === 'success'
                ? 'var(--success-border)'
                : 'var(--border-hairline)',
            color:
              statusMessage.type === 'success' ? 'var(--success-fg)' : 'var(--text-primary)',
          }}
        >
          {statusMessage.type === 'success' && <Check className="h-4 w-4 shrink-0" />}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Upload & Mode Switch */}
      <div
        className="rounded-xl border p-6 sm:p-8 space-y-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            className="inline-flex rounded-lg border p-1"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <button
              type="button"
              onClick={() => setMode('json')}
              className="min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: mode === 'json' ? 'var(--bg-surface)' : 'transparent',
                color: 'var(--text-primary)',
              }}
            >
              JSON Batch Import
            </button>
            <button
              type="button"
              onClick={() => setMode('plaintext')}
              className="min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: mode === 'plaintext' ? 'var(--bg-surface)' : 'transparent',
                color: 'var(--text-primary)',
              }}
            >
              Plain Text Passage
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Choose .json or .txt file</span>
              <input
                type="file"
                accept=".json,.txt,application/json,text/plain"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>

            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>JSON Template</span>
            </button>
          </div>
        </div>

        {mode === 'json' ? (
          <div className="space-y-4">
            <div>
              <label
                htmlFor="json-import-textarea"
                className="block text-xs font-medium mb-2"
                style={{ color: 'var(--text-secondary)' }}
              >
                Paste JSON matching a full 66-book Bible (book → chapters → verses) or the dailyReadings / continuousDays schema
              </label>
              <textarea
                id="json-import-textarea"
                rows={10}
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder={JSON.stringify(SAMPLE_TEMPLATE, null, 2)}
                className="w-full rounded-lg border p-3.5 font-mono text-xs leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setJsonInput(JSON.stringify(SAMPLE_TEMPLATE, null, 2))}
                className="text-xs font-medium underline underline-offset-4 cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                Fill with example JSON
              </button>

              <button
                type="button"
                onClick={handleJsonSubmit}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-text-on-solid)',
                }}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Load JSON into Reader</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="plain-target"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Target Section
                </label>
                <select
                  id="plain-target"
                  value={plainTarget}
                  onChange={(e) => setPlainTarget(e.target.value as 'continuous' | 'daily')}
                  className="min-h-[40px] w-full rounded-lg border px-3 py-2 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <option value="continuous">90-Day Continuous (Day 1–90)</option>
                  <option value="daily">Daily Reading</option>
                </select>
              </div>

              {plainTarget === 'continuous' && (
                <div>
                  <label
                    htmlFor="plain-day"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Day Number (1–90)
                  </label>
                  <input
                    id="plain-day"
                    type="number"
                    min={1}
                    max={90}
                    value={plainDay}
                    onChange={(e) => setPlainDay(Number(e.target.value) || 1)}
                    className="min-h-[40px] w-full rounded-lg border px-3 py-2 text-xs tabular-nums"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="plain-reference"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Scripture Reference
                </label>
                <input
                  id="plain-reference"
                  type="text"
                  value={plainReference}
                  onChange={(e) => setPlainReference(e.target.value)}
                  placeholder="e.g. Genesis 1–4"
                  className="min-h-[40px] w-full rounded-lg border px-3 py-2 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="plain-title"
                className="block text-xs font-medium mb-1.5"
                style={{ color: 'var(--text-secondary)' }}
              >
                Passage Title
              </label>
              <input
                id="plain-title"
                type="text"
                value={plainTitle}
                onChange={(e) => setPlainTitle(e.target.value)}
                placeholder="e.g. Creation and Early Humanity"
                className="min-h-[40px] w-full rounded-lg border px-3 py-2 text-xs"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div>
              <label
                htmlFor="plain-body"
                className="block text-xs font-medium mb-1.5"
                style={{ color: 'var(--text-secondary)' }}
              >
                Passage Text (for 90-Day Continuous, any verse/chapter numbers will be stripped automatically into book prose)
              </label>
              <textarea
                id="plain-body"
                rows={9}
                value={plainText}
                onChange={(e) => setPlainText(e.target.value)}
                placeholder="Paste Scripture text here. Separate paragraphs with a blank line."
                className="w-full rounded-lg border p-3.5 font-serif-book text-sm leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handlePlainTextSave}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-text-on-solid)',
                }}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Save Local Passage</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Full Study Backup Export & Restore */}
      <section
        className="rounded-xl border p-6 sm:p-8 space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Full Study Backup &amp; Portability</span>
            </div>
            <h2 className="font-serif-book text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              Export or Restore All Progress, Highlights &amp; Notes
            </h2>
            <p className="text-xs leading-relaxed max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              Saves Daily &amp; 90-Day progress, Eschatology completed units, Verse Highlights, Scripture Margin Notes, Apologetics bookmarks/mastery/notes, SM-2 flashcard schedules, and display settings into one portable JSON file.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const json = onExportBackup();
                const blob = new Blob([json], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `nrsvue-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
                a.click();
                URL.revokeObjectURL(url);
                setStatusMessage({
                  type: 'success',
                  text: 'Exported full local study backup (.json).',
                });
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--accent-text-on-solid)',
              }}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export Study Backup</span>
            </button>

            <label
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restore Backup (.json)</span>
              <input
                type="file"
                accept=".json,application/json"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    try {
                      onRestoreBackup(String(reader.result ?? ''));
                      setStatusMessage({
                        type: 'success',
                        text: `Restored study backup from "${file.name}".`,
                      });
                    } catch (err) {
                      setStatusMessage({
                        type: 'error',
                        text: err instanceof Error ? err.message : 'Invalid study backup file.',
                      });
                    }
                  };
                  reader.readAsText(file);
                  e.target.value = '';
                }}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Saved Highlights & Scripture Margin Notes Ledger */}
      <section
        className="rounded-xl border p-6 sm:p-8 space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif-book text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
            Saved Scripture Margin Notes &amp; Highlights
          </h2>
          <span className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {Object.keys(scriptureNotes).length} margin notes · {Object.keys(verseHighlights).length} highlights
          </span>
        </div>

        {Object.keys(scriptureNotes).length === 0 && Object.keys(verseHighlights).length === 0 ? (
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Click any verse in Daily Reading, Eschatology, or Bible &amp; Search to highlight it, or write a Margin Note in any reading section to see your unified study ledger here.
          </p>
        ) : (
          <div className="space-y-3">
            {Object.values(scriptureNotes).map((entry) => {
              const parts = entry.refKey.split(':');
              const maybeBook = BIBLE_BOOKS.find((b) => b.id === parts[0]);
              const maybeChapter = Number(parts[1]);
              return (
                <div
                  key={entry.refKey}
                  className="rounded-lg border p-3.5 space-y-1.5 text-xs"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                      {entry.label} · <span style={{ color: 'var(--text-muted)' }}>{entry.updatedAt}</span>
                    </span>
                    <div className="flex items-center gap-3">
                      {maybeBook && Number.isFinite(maybeChapter) && maybeChapter >= 1 && (
                        <button
                          type="button"
                          onClick={() => onJumpToChapter(maybeBook.id, maybeChapter)}
                          className="inline-flex items-center gap-1 font-medium cursor-pointer"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          <span>Open Chapter</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDeleteScriptureNote(entry.refKey)}
                        className="inline-flex items-center gap-1 cursor-pointer"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                  <p className="leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    {entry.note}
                  </p>
                </div>
              );
            })}

            {Object.keys(verseHighlights).length > 0 && (
              <div className="pt-2 flex flex-wrap gap-1.5">
                {Object.entries(verseHighlights).map(([refKey, color]) => {
                  const parts = refKey.split(':');
                  const maybeBook = BIBLE_BOOKS.find((b) => b.id === parts[0]);
                  const maybeCh = Number(parts[1]);
                  const maybeV = Number(parts[2]);
                  const label = maybeBook
                    ? `${maybeBook.name} ${maybeCh}:${maybeV}`
                    : refKey.replace(/:/g, ' ');
                  return (
                    <button
                      key={refKey}
                      type="button"
                      disabled={!maybeBook}
                      onClick={() => maybeBook && onJumpToChapter(maybeBook.id, maybeCh)}
                      className="min-h-[30px] rounded border px-2.5 py-0.5 text-[11px] font-medium cursor-pointer disabled:cursor-default"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                      title={`Highlight (${color})`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
