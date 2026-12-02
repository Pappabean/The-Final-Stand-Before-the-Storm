import { BookOpen, Check, ChevronLeft, ChevronRight, Compass, GitBranch, Layers } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BIBLE_BOOKS } from '../data/bibleCanon';
import { TWENTY_PRINCIPLES } from '../data/principles';
import { REVELATION_CROSS_REFS } from '../data/revelationCrossRefs';
import { REVELATION_STUDY_UNITS, RevelationStudyUnit } from '../data/revelationStudy';
import { FontSizeOption, ScriptureNoteEntry, VerseHighlightColor } from '../types/reader';
import { ImportedBibleBooks } from '../utils/localBibleStore';
import { AudioReadAloudBar } from './AudioReadAloudBar';
import { CrossReferenceList } from './CrossReferenceList';
import { EschatologyMatrixPanel } from './EschatologyMatrixPanel';
import { LexiconPanel } from './LexiconPanel';
import { ScriptureMarginNoteCard } from './ScriptureMarginNoteCard';

interface EschatologyViewProps {
  bible: ImportedBibleBooks | null;
  currentUnitId: string;
  completedUnitIds: string[];
  fontSize: FontSizeOption;
  verseHighlights: Record<string, VerseHighlightColor>;
  scriptureNotes: Record<string, ScriptureNoteEntry>;
  onSelectUnit: (unitId: string) => void;
  onToggleUnitComplete: (unitId: string) => void;
  onToggleVerseHighlight: (refKey: string, color?: VerseHighlightColor) => void;
  onSaveScriptureNote: (refKey: string, label: string, note: string) => void;
  onDeleteScriptureNote: (refKey: string) => void;
  onOpenPrinciplesGuide: () => void;
  onOpenImport: () => void;
}

const FONT_SIZE_CLASSES: Record<FontSizeOption, string> = {
  sm: 'text-[16px] leading-[1.85]',
  base: 'text-[18px] leading-[1.9]',
  lg: 'text-[20px] leading-[1.95]',
  xl: 'text-[22px] leading-[1.95]',
};

function extractRevelationChapters(
  unit: RevelationStudyUnit,
  bible: ImportedBibleBooks | null
): { chapter: number; verses: { verse: number; text: string }[] }[] {
  const revChapters = bible?.books?.revelation;
  if (!revChapters) return [];

  const result: { chapter: number; verses: { verse: number; text: string }[] }[] = [];

  for (let ch = unit.startChapter; ch <= unit.endChapter; ch++) {
    const rawVerses = revChapters[ch - 1];
    if (!rawVerses) continue;

    let startV = 1;
    let endV = rawVerses.length;

    if (unit.id === 'rev-6-8' && ch === 8) {
      endV = 1;
    } else if (unit.id === 'rev-8-11' && ch === 8) {
      startV = 2;
    }

    const slice = rawVerses.slice(startV - 1, endV).map((text, idx) => ({
      verse: startV + idx,
      text: text.trim(),
    }));

    if (slice.length > 0) {
      result.push({ chapter: ch, verses: slice });
    }
  }

  return result;
}

export function EschatologyView({
  bible,
  currentUnitId,
  completedUnitIds,
  fontSize,
  verseHighlights,
  scriptureNotes,
  onSelectUnit,
  onToggleUnitComplete,
  onToggleVerseHighlight,
  onSaveScriptureNote,
  onDeleteScriptureNote,
  onOpenPrinciplesGuide,
  onOpenImport,
}: EschatologyViewProps) {
  const [textFormat, setTextFormat] = useState<'continuous' | 'verse'>('verse');
  const [workbenchTab, setWorkbenchTab] = useState<'principles' | 'symbols' | 'matrix'>('principles');
  const [expandedPrincipleId, setExpandedPrincipleId] = useState<number | null>(12);

  const currentIdx = Math.max(
    0,
    REVELATION_STUDY_UNITS.findIndex((u) => u.id === currentUnitId)
  );
  const activeUnit = REVELATION_STUDY_UNITS[currentIdx] ?? REVELATION_STUDY_UNITS[0];
  const isStudied = completedUnitIds.includes(activeUnit.id);
  const studiedCount = REVELATION_STUDY_UNITS.filter((u) =>
    completedUnitIds.includes(u.id)
  ).length;

  const chapterBlocks = useMemo(
    () => extractRevelationChapters(activeUnit, bible),
    [activeUnit, bible]
  );

  const unitCrossRefs = useMemo(
    () => REVELATION_CROSS_REFS.filter((ref) => ref.unitId === activeUnit.id),
    [activeUnit.id]
  );

  const continuousParagraphs = useMemo(() => {
    const paragraphs: string[] = [];
    const VERSES_PER_PARAGRAPH = 6;
    for (const block of chapterBlocks) {
      for (let i = 0; i < block.verses.length; i += VERSES_PER_PARAGRAPH) {
        const chunk = block.verses
          .slice(i, i + VERSES_PER_PARAGRAPH)
          .map((v) => v.text)
          .join(' ');
        if (chunk) paragraphs.push(chunk);
      }
    }
    return paragraphs;
  }, [chapterBlocks]);

  const sampleRevelationProse = useMemo(() => {
    const revSpec = BIBLE_BOOKS.find((b) => b.id === 'revelation');
    if (!revSpec) return [];
    const index = activeUnit.startChapter <= 11 ? 0 : 1;
    return [revSpec.sections[index]?.prose ?? revSpec.sections[0].prose];
  }, [activeUnit.startChapter]);

  const expandedPrinciple = useMemo(
    () => TWENTY_PRINCIPLES.find((p) => p.id === expandedPrincipleId) ?? null,
    [expandedPrincipleId]
  );

  return (
    <div className="space-y-6">
      {/* Header & Study Unit Progression */}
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
              <span>Eschatology</span>
              <span aria-hidden="true">·</span>
              <span>Revelation Study Tool</span>
              <span aria-hidden="true">·</span>
              <span>
                Unit {activeUnit.unitNumber} of {REVELATION_STUDY_UNITS.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{studiedCount} of 7 studied</span>
            </div>
            <h1
              className="mt-1.5 font-serif-book text-2xl sm:text-3xl font-semibold tracking-tight text-balance"
              style={{ color: 'var(--text-primary)' }}
            >
              {activeUnit.title}
            </h1>
            <div
              className="mt-1.5 flex flex-wrap items-center gap-2 text-xs"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span className="font-medium">{activeUnit.reference}</span>
              <span aria-hidden="true">·</span>
              <span>{activeUnit.genreFocus}</span>
              <span aria-hidden="true">·</span>
              <span>{activeUnit.covenantHorizon}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (currentIdx > 0) onSelectUnit(REVELATION_STUDY_UNITS[currentIdx - 1].id);
              }}
              disabled={currentIdx === 0}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev Unit</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (currentIdx < REVELATION_STUDY_UNITS.length - 1) {
                  onSelectUnit(REVELATION_STUDY_UNITS[currentIdx + 1].id);
                }
              }}
              disabled={currentIdx >= REVELATION_STUDY_UNITS.length - 1}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <span>Next Unit</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 7-Movement Canonical Strip */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {REVELATION_STUDY_UNITS.map((unit) => {
            const active = unit.id === activeUnit.id;
            const done = completedUnitIds.includes(unit.id);
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onSelectUnit(unit.id)}
                className="flex min-h-[44px] flex-col items-start justify-center rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: active
                    ? 'var(--accent-primary)'
                    : done
                      ? 'var(--success-bg)'
                      : 'var(--bg-surface)',
                  borderColor: active
                    ? 'var(--accent-primary)'
                    : done
                      ? 'var(--success-border)'
                      : 'var(--border-hairline)',
                  color: active
                    ? 'var(--accent-text-on-solid)'
                    : done
                      ? 'var(--success-fg)'
                      : 'var(--text-primary)',
                }}
              >
                <span className="text-[11px] font-semibold tabular-nums whitespace-nowrap">
                  Unit {unit.unitNumber}
                </span>
                <span className="text-[11px] opacity-85 truncate w-full">
                  {unit.reference.replace('Revelation ', 'Rev ')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Two-Column Study Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <article
            className="rounded-xl border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <p
              className="text-sm leading-relaxed pb-5 mb-6 border-b"
              style={{
                color: 'var(--text-secondary)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              {activeUnit.overview}
            </p>

            {/* Passage Mode & Completion Controls */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div
                className="inline-flex rounded-lg border p-1"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setTextFormat('verse')}
                  className="min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      textFormat === 'verse' ? 'var(--bg-surface)' : 'transparent',
                    color: 'var(--text-primary)',
                  }}
                >
                  Verse Study
                </button>
                <button
                  type="button"
                  onClick={() => setTextFormat('continuous')}
                  className="min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      textFormat === 'continuous' ? 'var(--bg-surface)' : 'transparent',
                    color: 'var(--text-primary)',
                  }}
                >
                  Continuous Flow
                </button>
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete(activeUnit.id)}
                aria-pressed={isStudied}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  backgroundColor: isStudied ? 'var(--success-bg)' : 'var(--accent-primary)',
                  borderColor: isStudied ? 'var(--success-border)' : 'var(--accent-primary)',
                  color: isStudied ? 'var(--success-fg)' : 'var(--accent-text-on-solid)',
                }}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{isStudied ? 'Unit Studied' : 'Mark Unit Studied'}</span>
              </button>
            </div>

            {continuousParagraphs.length > 0 && (
              <div className="mb-6">
                <AudioReadAloudBar
                  title={activeUnit.reference}
                  segments={continuousParagraphs}
                />
              </div>
            )}

            {/* NRSVue Passage (when loaded locally) or Sample Placeholder + Clickable Cross-References */}
            {chapterBlocks.length === 0 ? (
              <div>
                <div
                  className={`font-serif-book space-y-5 max-w-prose ${FONT_SIZE_CLASSES[fontSize]}`}
                  style={{ color: 'var(--text-primary)' }}
                >
                  {sampleRevelationProse.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  <p className="font-sans-ui text-xs" style={{ color: 'var(--text-muted)' }}>
                    Loading full Literal Standard Version (LSV) text for {activeUnit.reference}. You can also import a custom local Bible JSON via{' '}
                    <button
                      type="button"
                      onClick={onOpenImport}
                      className="font-medium underline underline-offset-4 cursor-pointer"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      Import Text
                    </button>
                    .
                  </p>
                </div>

                <CrossReferenceList
                  crossRefs={unitCrossRefs}
                  bible={bible}
                  heading={`Scripture References in ${activeUnit.reference}`}
                  onOpenImport={onOpenImport}
                />
              </div>
            ) : textFormat === 'continuous' ? (
              <div>
                <div
                  className={`font-serif-book space-y-6 max-w-prose ${FONT_SIZE_CLASSES[fontSize]}`}
                  style={{ color: 'var(--text-primary)' }}
                >
                  {continuousParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif-book first-letter:text-5xl first-letter:font-semibold first-letter:leading-none'
                          : ''
                      }
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <CrossReferenceList
                  crossRefs={unitCrossRefs}
                  bible={bible}
                  heading={`Scripture References in ${activeUnit.reference}`}
                  onOpenImport={onOpenImport}
                />
              </div>
            ) : (
              <div className="space-y-10">
                {chapterBlocks.map((block) => {
                  const chapterRefs = unitCrossRefs.filter(
                    (ref) => ref.chapter === block.chapter
                  );
                  return (
                    <section key={block.chapter} className="space-y-4">
                      <h2
                        className="font-sans-ui text-xs font-semibold tracking-wide"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Revelation {block.chapter}
                      </h2>
                      <p
                        className={`font-serif-book max-w-prose ${FONT_SIZE_CLASSES[fontSize]}`}
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {block.verses.map((v, idx) => {
                          const hlKey = `revelation:${block.chapter}:${v.verse}`;
                          const hl = verseHighlights[hlKey];
                          return (
                            <span
                              key={v.verse}
                              onClick={() => onToggleVerseHighlight(hlKey, 'amber')}
                              title="Click to toggle highlight"
                              className="rounded px-0.5 cursor-pointer transition-colors"
                              style={
                                hl
                                  ? { backgroundColor: 'rgba(196, 142, 42, 0.22)' }
                                  : undefined
                              }
                            >
                              <sup
                                className="font-sans-ui mr-1.5 text-[0.65em] font-semibold tabular-nums select-none"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                {v.verse}
                              </sup>
                              <span>{v.text}</span>
                              {idx < block.verses.length - 1 ? ' ' : ''}
                            </span>
                          );
                        })}
                      </p>

                      {chapterRefs.length > 0 && (
                        <CrossReferenceList
                          crossRefs={chapterRefs}
                          bible={bible}
                          heading={`Referenced Elsewhere from Revelation ${block.chapter}`}
                          onOpenImport={onOpenImport}
                        />
                      )}
                    </section>
                  );
                })}
              </div>
            )}

            <footer
              className="mt-8 pt-5 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-muted)',
              }}
            >
              <span>
                {bible
                  ? `Word-for-word text: ${bible.translation} · ${activeUnit.reference}`
                  : `Loading LSV text for ${activeUnit.reference}...`}
              </span>
              <button
                type="button"
                onClick={onOpenImport}
                className="font-medium underline underline-offset-4 cursor-pointer whitespace-nowrap"
                style={{ color: 'var(--accent-primary)' }}
              >
                Import custom text
              </button>
            </footer>
          </article>

          <ScriptureMarginNoteCard
            refKey={`eschatology:${activeUnit.id}`}
            label={`${activeUnit.reference} (${activeUnit.title})`}
            existingNote={scriptureNotes[`eschatology:${activeUnit.id}`]}
            onSaveNote={onSaveScriptureNote}
            onDeleteNote={onDeleteScriptureNote}
          />

          <LexiconPanel
            passageText={continuousParagraphs.join(' ')}
            bible={bible}
            onOpenPrinciplesGuide={onOpenPrinciplesGuide}
          />
        </div>

        {/* Right Column: Interactive 20-Principles & Symbol Study Workbench */}
        <aside
          aria-label="Revelation interpretive study workbench"
          className="lg:col-span-5 lg:sticky lg:top-20 space-y-4"
        >
          <div
            className="rounded-xl border p-5 sm:p-6 space-y-5"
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
                  onClick={() => setWorkbenchTab('principles')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      workbenchTab === 'principles' ? 'var(--bg-surface)' : 'transparent',
                    color: 'var(--text-primary)',
                  }}
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>20-Principles</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWorkbenchTab('symbols')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      workbenchTab === 'symbols' ? 'var(--bg-surface)' : 'transparent',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Symbols</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWorkbenchTab('matrix')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      workbenchTab === 'matrix' ? 'var(--bg-surface)' : 'transparent',
                    color: 'var(--text-primary)',
                  }}
                >
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Views &amp; OT Roots</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenPrinciplesGuide}
                className="text-xs font-medium underline underline-offset-4 whitespace-nowrap cursor-pointer"
                style={{ color: 'var(--accent-primary)' }}
              >
                Full 20 Guide
              </button>
            </div>

            {workbenchTab === 'principles' ? (
              <div className="space-y-5 text-sm">
                {activeUnit.principleLenses.map((lens) => (
                  <div
                    key={lens.category}
                    className="pt-4 first:pt-0 border-t first:border-t-0"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h2 className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {lens.category}
                      </h2>
                      <div className="flex flex-wrap items-center gap-1">
                        {lens.principleNumbers.map((num) => {
                          const isSelected = expandedPrincipleId === num;
                          return (
                            <button
                              key={num}
                              type="button"
                              onClick={() =>
                                setExpandedPrincipleId(isSelected ? null : num)
                              }
                              title={`Inspect Principle ${num}`}
                              className="min-h-[28px] min-w-[28px] rounded border px-1.5 text-[11px] font-semibold tabular-nums transition-colors cursor-pointer"
                              style={{
                                backgroundColor: isSelected
                                  ? 'var(--accent-primary)'
                                  : 'var(--bg-elevated)',
                                borderColor: isSelected
                                  ? 'var(--accent-primary)'
                                  : 'var(--border-hairline)',
                                color: isSelected
                                  ? 'var(--accent-text-on-solid)'
                                  : 'var(--text-primary)',
                              }}
                            >
                              {num}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <p
                      className="text-[13px] leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {lens.analysis}
                    </p>
                  </div>
                ))}

                {expandedPrinciple && (
                  <div
                    className="rounded-lg border p-3.5 space-y-1"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className="font-semibold tabular-nums"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        Principle {String(expandedPrinciple.id).padStart(2, '0')} ·{' '}
                        {expandedPrinciple.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedPrincipleId(null)}
                        className="text-[11px] underline cursor-pointer"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Close
                      </button>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {expandedPrinciple.summary}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {expandedPrinciple.detail}
                    </p>
                  </div>
                )}

                <div
                  className="pt-4 border-t space-y-1"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <h3 className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Descriptive vs. Prescriptive (Principles 16 &amp; 17)
                  </h3>
                  <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {activeUnit.descriptiveVsPrescriptive}
                  </p>
                </div>

                <div
                  className="pt-4 border-t space-y-1"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <h3 className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Translation &amp; Manuscript Note (Principles 19 &amp; 20)
                  </h3>
                  <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {activeUnit.translationAndManuscriptNote}
                  </p>
                </div>
              </div>
            ) : workbenchTab === 'symbols' ? (
              <div className="space-y-4">
                <div
                  className="flex items-center gap-2 text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Grounded in Principles 11 &amp; 12 (Apocalyptic Symbolism &amp; Intertextual Links)
                  </span>
                </div>

                {activeUnit.symbols.map((sym) => (
                  <div
                    key={sym.symbol}
                    className="rounded-lg border p-4 space-y-2"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <h3
                      className="font-serif-book text-base font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {sym.symbol}
                    </h3>
                    <div className="space-y-1.5 text-[13px] leading-relaxed">
                      <p style={{ color: 'var(--text-secondary)' }}>
                        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          First-Century Meaning:{' '}
                        </span>
                        {sym.firstCenturyMeaning}
                      </p>
                      <p style={{ color: 'var(--text-secondary)' }}>
                        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          OT Roots:{' '}
                        </span>
                        {sym.oldTestamentRoots}
                      </p>
                      <p style={{ color: 'var(--text-secondary)' }}>
                        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          Guardrail:{' '}
                        </span>
                        {sym.misreadingToAvoid}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EschatologyMatrixPanel unitId={activeUnit.id} bible={bible} />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
