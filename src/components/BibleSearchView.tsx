import { BookOpen, Columns2, Eye, EyeOff, Highlighter, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BIBLE_BOOKS } from '../data/bibleCanon';
import { FontSizeOption, ScriptureNoteEntry, VerseHighlightColor } from '../types/reader';
import { ImportedBibleBooks } from '../utils/localBibleStore';
import { AudioReadAloudBar } from './AudioReadAloudBar';
import { LexiconPanel } from './LexiconPanel';
import { ScriptureMarginNoteCard } from './ScriptureMarginNoteCard';

interface BibleSearchViewProps {
  bible: ImportedBibleBooks | null;
  bookId: string;
  chapter: number;
  fontSize: FontSizeOption;
  showVerseNumbers: boolean;
  verseHighlights: Record<string, VerseHighlightColor>;
  scriptureNotes: Record<string, ScriptureNoteEntry>;
  onSelectChapter: (bookId: string, chapter: number) => void;
  onToggleVerseNumbers: () => void;
  onToggleVerseHighlight: (refKey: string, color?: VerseHighlightColor) => void;
  onSaveScriptureNote: (refKey: string, label: string, note: string) => void;
  onDeleteScriptureNote: (refKey: string) => void;
  onOpenPrinciplesGuide: () => void;
}

const FONT_SIZE_CLASSES: Record<FontSizeOption, string> = {
  sm: 'text-[16px] leading-[1.85]',
  base: 'text-[18px] leading-[1.9]',
  lg: 'text-[20px] leading-[1.95]',
  xl: 'text-[22px] leading-[1.95]',
};

const HIGHLIGHT_STYLES: Record<VerseHighlightColor, string> = {
  amber: 'rgba(196, 142, 42, 0.22)',
  warm: 'rgba(138, 90, 43, 0.20)',
  sage: 'rgba(74, 124, 89, 0.20)',
};

export function BibleSearchView({
  bible,
  bookId,
  chapter,
  fontSize,
  showVerseNumbers,
  verseHighlights,
  scriptureNotes,
  onSelectChapter,
  onToggleVerseNumbers,
  onToggleVerseHighlight,
  onSaveScriptureNote,
  onDeleteScriptureNote,
  onOpenPrinciplesGuide,
}: BibleSearchViewProps) {
  const [mode, setMode] = useState<'browse' | 'search'>('browse');
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareBookId, setCompareBookId] = useState('daniel');
  const [compareChapter, setCompareChapter] = useState(7);
  const [activeHighlightColor, setActiveHighlightColor] = useState<VerseHighlightColor>('amber');
  const [focusedVerse, setFocusedVerse] = useState<number | null>(null);

  const [query, setQuery] = useState('');
  const [testamentFilter, setTestamentFilter] = useState<'all' | 'Old Testament' | 'New Testament'>('all');
  const [searchBookFilter, setSearchBookFilter] = useState<string>('all');
  const [maxResults, setMaxResults] = useState(60);

  const activeBook = BIBLE_BOOKS.find((b) => b.id === bookId) ?? BIBLE_BOOKS[42]; // John default fallback
  const safeChapter = Math.min(Math.max(1, chapter), activeBook.chapters);
  const chapterVerses = bible?.books?.[activeBook.id]?.[safeChapter - 1] ?? [];

  const compareBook = BIBLE_BOOKS.find((b) => b.id === compareBookId) ?? BIBLE_BOOKS[26]; // Daniel
  const safeCompareChapter = Math.min(Math.max(1, compareChapter), compareBook.chapters);
  const compareVerses = bible?.books?.[compareBook.id]?.[safeCompareChapter - 1] ?? [];

  const chapterTextJoined = useMemo(() => chapterVerses.join(' '), [chapterVerses]);

  const audioSegments = useMemo(() => {
    if (chapterVerses.length === 0) return [];
    const chunks: string[] = [];
    for (let i = 0; i < chapterVerses.length; i += 5) {
      chunks.push(chapterVerses.slice(i, i + 5).join(' '));
    }
    return chunks;
  }, [chapterVerses]);

  const searchResults = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (clean.length < 2 || !bible) return [];

    const matches: {
      bookId: string;
      bookName: string;
      chapter: number;
      verse: number;
      text: string;
    }[] = [];

    for (const book of BIBLE_BOOKS) {
      if (testamentFilter !== 'all' && book.testament !== testamentFilter) continue;
      if (searchBookFilter !== 'all' && book.id !== searchBookFilter) continue;

      const chapters = bible.books[book.id];
      if (!chapters) continue;

      for (let cIdx = 0; cIdx < chapters.length; cIdx++) {
        const verses = chapters[cIdx];
        for (let vIdx = 0; vIdx < verses.length; vIdx++) {
          const text = verses[vIdx];
          if (text.toLowerCase().includes(clean)) {
            matches.push({
              bookId: book.id,
              bookName: book.name,
              chapter: cIdx + 1,
              verse: vIdx + 1,
              text,
            });
            if (matches.length >= 250) return matches;
          }
        }
      }
    }
    return matches;
  }, [query, bible, testamentFilter, searchBookFilter]);

  const marginNoteKey =
    focusedVerse !== null
      ? `${activeBook.id}:${safeChapter}:${focusedVerse}`
      : `chapter:${activeBook.id}:${safeChapter}`;
  const marginNoteLabel =
    focusedVerse !== null
      ? `${activeBook.name} ${safeChapter}:${focusedVerse}`
      : `${activeBook.name} ${safeChapter}`;

  return (
    <div className="space-y-6">
      {/* Header & Mode Switch */}
      <header
        className="rounded-xl border p-5 sm:p-6 space-y-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                Full Bible &amp; Search
              </span>
              <span aria-hidden="true">·</span>
              <span>66 Books · 1,189 Chapters · 31,104 Verses (LSV)</span>
            </div>
            <h1
              className="font-serif-book text-2xl sm:text-3xl font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Read, Search &amp; Compare Scripture
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              Jump to any book and chapter, search across the entire Bible offline, compare parallel canonical passages side-by-side (Principles 8 &amp; 12), and click any verse to highlight or attach a margin note.
            </p>
          </div>

          <div
            className="inline-flex rounded-lg border p-1 self-start"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <button
              type="button"
              onClick={() => setMode('browse')}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: mode === 'browse' ? 'var(--bg-surface)' : 'transparent',
                color: 'var(--text-primary)',
              }}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Book Browser</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('search')}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: mode === 'search' ? 'var(--bg-surface)' : 'transparent',
                color: 'var(--text-primary)',
              }}
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Full-Bible Search</span>
            </button>
          </div>
        </div>
      </header>

      {/* MODE 1: FULL-BIBLE SEARCH */}
      {mode === 'search' && (
        <div className="space-y-5">
          <div
            className="rounded-xl border p-4 sm:p-5 space-y-4"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-6 relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
                  style={{ color: 'var(--text-muted)' }}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setMaxResults(60);
                  }}
                  placeholder="Search words or phrases (e.g., steadfast love, son of man, lamb)..."
                  aria-label="Search full LSV Bible text"
                  className="min-h-[42px] w-full rounded-lg border pl-9 pr-3 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              <div className="sm:col-span-3">
                <select
                  aria-label="Filter search by testament"
                  value={testamentFilter}
                  onChange={(e) =>
                    setTestamentFilter(
                      e.target.value as 'all' | 'Old Testament' | 'New Testament'
                    )
                  }
                  className="min-h-[42px] w-full rounded-lg border px-3 text-xs cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <option value="all">Both Testaments (66 Books)</option>
                  <option value="Old Testament">Old Testament (39 Books)</option>
                  <option value="New Testament">New Testament (27 Books)</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <select
                  aria-label="Filter search by book"
                  value={searchBookFilter}
                  onChange={(e) => setSearchBookFilter(e.target.value)}
                  className="min-h-[42px] w-full rounded-lg border px-3 text-xs cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <option value="all">Any Book</option>
                  {BIBLE_BOOKS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {query.trim().length > 0 && query.trim().length < 2 && (
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Type at least 2 characters to search all 31,104 verses.
              </p>
            )}
          </div>

          {query.trim().length >= 2 && (
            <div
              className="rounded-xl border p-5 sm:p-6 space-y-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {searchResults.length >= 250
                    ? '250+ matching verses (refine query to narrow further)'
                    : `${searchResults.length} matching verse${searchResults.length === 1 ? '' : 's'}`}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  Click any result to read in full chapter context
                </span>
              </div>

              {searchResults.length === 0 ? (
                <p className="text-sm py-4" style={{ color: 'var(--text-secondary)' }}>
                  No verses matched “{query.trim()}”. Try a shorter root word or broaden your book filter.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {searchResults.slice(0, maxResults).map((hit) => (
                    <button
                      key={`${hit.bookId}:${hit.chapter}:${hit.verse}`}
                      type="button"
                      onClick={() => {
                        onSelectChapter(hit.bookId, hit.chapter);
                        setFocusedVerse(hit.verse);
                        setMode('browse');
                      }}
                      className="w-full text-left rounded-lg border p-3.5 space-y-1 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                      }}
                    >
                      <div className="text-xs font-semibold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                        {hit.bookName} {hit.chapter}:{hit.verse}
                      </div>
                      <p className="font-serif-book text-[15px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {hit.text}
                      </p>
                    </button>
                  ))}

                  {searchResults.length > maxResults && (
                    <div className="pt-2 text-center">
                      <button
                        type="button"
                        onClick={() => setMaxResults((n) => n + 60)}
                        className="min-h-[38px] rounded-lg border px-4 py-1.5 text-xs font-medium cursor-pointer"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        Show More Results ({searchResults.length - maxResults} remaining)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MODE 2: BOOK & CHAPTER BROWSER (+ SIDE-BY-SIDE COMPARISON) */}
      {mode === 'browse' && (
        <div className="space-y-6">
          {/* Book & Chapter Bar */}
          <div
            className="rounded-xl border p-4 sm:p-5 space-y-4"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Select Bible book"
                  value={activeBook.id}
                  onChange={(e) => {
                    onSelectChapter(e.target.value, 1);
                    setFocusedVerse(null);
                  }}
                  className="min-h-[40px] rounded-lg border px-3 text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <optgroup label="Old Testament (39)">
                    {BIBLE_BOOKS.filter((b) => b.testament === 'Old Testament').map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="New Testament (27)">
                    {BIBLE_BOOKS.filter((b) => b.testament === 'New Testament').map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </optgroup>
                </select>

                <select
                  aria-label="Select chapter"
                  value={safeChapter}
                  onChange={(e) => {
                    onSelectChapter(activeBook.id, Number(e.target.value));
                    setFocusedVerse(null);
                  }}
                  className="min-h-[40px] rounded-lg border px-3 text-xs font-medium tabular-nums cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {Array.from({ length: activeBook.chapters }, (_, i) => i + 1).map((ch) => (
                    <option key={ch} value={ch}>
                      Chapter {ch}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleVerseNumbers}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: showVerseNumbers ? 'var(--bg-elevated)' : 'transparent',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {showVerseNumbers ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  <span>{showVerseNumbers ? 'Hide Verse #' : 'Show Verse #'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCompareOpen((prev) => !prev)}
                  aria-pressed={compareOpen}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: compareOpen ? 'var(--accent-primary)' : 'var(--bg-canvas)',
                    borderColor: compareOpen ? 'var(--accent-primary)' : 'var(--border-hairline)',
                    color: compareOpen ? 'var(--accent-text-on-solid)' : 'var(--text-primary)',
                  }}
                >
                  <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{compareOpen ? 'Close Side-by-Side' : 'Compare Side-by-Side'}</span>
                </button>
              </div>
            </div>

            {/* Highlight Brush Selector */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t text-xs" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                  <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Click any verse to highlight / note:</span>
                </span>
                {(['amber', 'warm', 'sage'] as const).map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setActiveHighlightColor(col)}
                    className="min-h-[28px] rounded border px-2.5 py-0.5 text-[11px] font-medium capitalize cursor-pointer"
                    style={{
                      backgroundColor: HIGHLIGHT_STYLES[col],
                      borderColor:
                        activeHighlightColor === col ? 'var(--accent-primary)' : 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {col}
                  </button>
                ))}
              </div>

              {focusedVerse !== null && (
                <button
                  type="button"
                  onClick={() => setFocusedVerse(null)}
                  className="text-[11px] underline cursor-pointer"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Switch Margin Note back to Full Chapter
                </button>
              )}
            </div>
          </div>

          {/* Audio Read-Aloud */}
          <AudioReadAloudBar
            title={`${activeBook.name} ${safeChapter}`}
            segments={audioSegments}
          />

          {/* Reading Panes (1 Column or Side-by-Side 2 Columns) */}
          <div className={compareOpen ? 'grid gap-6 lg:grid-cols-2 items-start' : 'space-y-6'}>
            <article
              className="rounded-xl border p-6 sm:p-8 space-y-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-baseline justify-between gap-2 pb-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                <div>
                  <h2 className="font-serif-book text-xl sm:text-2xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {activeBook.name} {safeChapter}
                  </h2>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {activeBook.era} · {activeBook.genre}
                  </span>
                </div>
                <span className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {chapterVerses.length} verses
                </span>
              </div>

              {chapterVerses.length === 0 ? (
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Loading LSV chapter text...
                </p>
              ) : (
                <p
                  className={`font-serif-book max-w-prose ${FONT_SIZE_CLASSES[fontSize]}`}
                  style={{ color: 'var(--text-primary)' }}
                >
                  {chapterVerses.map((text, idx) => {
                    const v = idx + 1;
                    const refKey = `${activeBook.id}:${safeChapter}:${v}`;
                    const hl = verseHighlights[refKey];
                    const hasNote = Boolean(scriptureNotes[refKey]?.note);
                    const isFocused = focusedVerse === v;

                    return (
                      <span
                        key={v}
                        onClick={() => {
                          onToggleVerseHighlight(refKey, activeHighlightColor);
                          setFocusedVerse(v);
                        }}
                        title="Click to toggle highlight & focus margin note"
                        className="rounded px-0.5 cursor-pointer transition-colors"
                        style={{
                          backgroundColor: hl
                            ? HIGHLIGHT_STYLES[hl]
                            : isFocused
                              ? 'var(--bg-elevated)'
                              : 'transparent',
                          textDecoration: hasNote ? 'underline dotted var(--accent-primary)' : undefined,
                        }}
                      >
                        {showVerseNumbers && (
                          <sup
                            className="font-sans-ui mr-1 text-[0.65em] font-semibold tabular-nums select-none"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {v}
                          </sup>
                        )}
                        <span>{text}</span>
                        {idx < chapterVerses.length - 1 ? ' ' : ''}
                      </span>
                    );
                  })}
                </p>
              )}
            </article>

            {/* Optional Side-by-Side Comparison Pane */}
            {compareOpen && (
              <article
                className="rounded-xl border p-6 sm:p-8 space-y-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Compare book"
                      value={compareBook.id}
                      onChange={(e) => {
                        setCompareBookId(e.target.value);
                        setCompareChapter(1);
                      }}
                      className="min-h-[36px] rounded-lg border px-2.5 text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {BIBLE_BOOKS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Compare chapter"
                      value={safeCompareChapter}
                      onChange={(e) => setCompareChapter(Number(e.target.value))}
                      className="min-h-[36px] rounded-lg border px-2.5 text-xs font-medium tabular-nums cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {Array.from({ length: compareBook.chapters }, (_, i) => i + 1).map((ch) => (
                        <option key={ch} value={ch}>
                          Ch. {ch}
                        </option>
                      ))}
                    </select>
                  </div>

                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Canonical Comparison (Principle 8 &amp; 12)
                  </span>
                </div>

                {compareVerses.length === 0 ? (
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    Loading comparison passage...
                  </p>
                ) : (
                  <p
                    className={`font-serif-book max-w-prose ${FONT_SIZE_CLASSES[fontSize]}`}
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {compareVerses.map((text, idx) => {
                      const v = idx + 1;
                      return (
                        <span key={v}>
                          {showVerseNumbers && (
                            <sup
                              className="font-sans-ui mr-1 text-[0.65em] font-semibold tabular-nums select-none"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              {v}
                            </sup>
                          )}
                          <span>{text}</span>
                          {idx < compareVerses.length - 1 ? ' ' : ''}
                        </span>
                      );
                    })}
                  </p>
                )}
              </article>
            )}
          </div>

          {/* Margin Note & Original Language Lexicon */}
          <div className="grid gap-6 lg:grid-cols-2 items-start">
            <ScriptureMarginNoteCard
              refKey={marginNoteKey}
              label={marginNoteLabel}
              existingNote={scriptureNotes[marginNoteKey]}
              onSaveNote={onSaveScriptureNote}
              onDeleteNote={onDeleteScriptureNote}
            />

            <LexiconPanel
              passageText={chapterTextJoined}
              bible={bible}
              onOpenPrinciplesGuide={onOpenPrinciplesGuide}
            />
          </div>
        </div>
      )}
    </div>
  );
}
