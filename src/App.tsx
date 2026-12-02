/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo } from 'react';
import { ApologeticsView } from './components/ApologeticsView';
import { BibleSearchView } from './components/BibleSearchView';
import { Continuous90View } from './components/Continuous90View';
import { DailyReadingView } from './components/DailyReadingView';
import { EschatologyView } from './components/EschatologyView';
import { ImportView } from './components/ImportView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PrinciplesView } from './components/PrinciplesView';
import { TopBar } from './components/TopBar';
import { SAMPLE_CONTINUOUS_DAYS, SAMPLE_DAILY_READINGS } from './data/sampleReadings';
import {
  buildContinuousDayFromBible,
  buildDailyReadingsFromBible,
  useFullBible,
} from './hooks/useFullBible';
import { useReaderStorage } from './hooks/useReaderStorage';
import { ActiveSection } from './types/reader';

const MOBILE_NAV: { id: ActiveSection; label: string }[] = [
  { id: 'daily', label: 'Daily Reading' },
  { id: 'continuous', label: '90-Day Continuous' },
  { id: 'search', label: 'Bible & Search' },
  { id: 'eschatology', label: 'Eschatology' },
  { id: 'apologetics', label: 'Apologetics' },
  { id: 'principles', label: '20 Principles' },
  { id: 'import', label: 'Import Text' },
];

export default function App() {
  const {
    state,
    setActiveSection,
    setDailyIndex,
    toggleDailyComplete,
    setCurrentContinuousDay,
    toggleContinuousDayComplete,
    setCurrentEschatologyUnitId,
    toggleEschatologyUnitComplete,
    updateApologetics,
    toggleApologeticsBookmark,
    setApologeticsMastery,
    toggleApologeticsPathStep,
    saveApologeticsNote,
    updateFlashcardProgress,
    importApologeticsPack,
    resetApologeticsCustomPack,
    updateSettings,
    setImportedReadings,
    resetImportedReadings,
    setSearchTarget,
    toggleVerseHighlight,
    saveScriptureNote,
    deleteScriptureNote,
    exportFullStudyBackup,
    restoreFullStudyBackup,
  } = useReaderStorage();

  const { bible: bundledLsvBible, isLoading: bibleLoading } = useFullBible();

  const activeFullBible = state.importedFullBible ?? bundledLsvBible;

  const dailyReadings = useMemo(() => {
    if (state.importedDaily && state.importedDaily.length > 0) {
      return state.importedDaily;
    }
    if (activeFullBible) {
      return buildDailyReadingsFromBible(activeFullBible);
    }
    return SAMPLE_DAILY_READINGS;
  }, [state.importedDaily, activeFullBible]);

  const continuousDays = useMemo(() => {
    return SAMPLE_CONTINUOUS_DAYS.map((sample) => {
      const override = state.importedContinuous?.[sample.day];
      if (override) return override;
      if (activeFullBible && sample.day === state.currentContinuousDay) {
        return buildContinuousDayFromBible(sample.day, activeFullBible);
      }
      return sample;
    });
  }, [state.importedContinuous, activeFullBible, state.currentContinuousDay]);

  const importedContinuousCount = state.importedContinuous
    ? Object.keys(state.importedContinuous).length
    : 0;

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-primary)',
      }}
    >
      <TopBar
        activeSection={state.activeSection}
        onSelectSection={setActiveSection}
        settings={state.settings}
        onUpdateSettings={updateSettings}
      />

      {/* Mobile Non-Sticky Navigation Strip */}
      <nav
        aria-label="Mobile sections"
        className="lg:hidden border-b overflow-x-auto"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center gap-1 px-4 py-2 min-w-max">
          {MOBILE_NAV.map((item) => {
            const active = state.activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                aria-current={active ? 'page' : undefined}
                className="min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {bibleLoading &&
          (state.activeSection === 'daily' ||
            state.activeSection === 'continuous' ||
            state.activeSection === 'search' ||
            state.activeSection === 'eschatology' ||
            state.activeSection === 'apologetics') &&
          !activeFullBible && (
            <div
              role="status"
              className="mb-6 rounded-xl border px-4 py-3 text-xs"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              Loading complete word-for-word Literal Standard Version (LSV) Scripture text...
            </div>
          )}

        {state.activeSection === 'daily' && (
          <DailyReadingView
            readings={dailyReadings}
            bible={activeFullBible}
            currentIndex={state.dailyIndex}
            completedIds={state.completedDailyIds}
            fontSize={state.settings.fontSize}
            showVerseNumbers={state.settings.showVerseNumbers}
            showStudyLens={state.settings.showStudyLens}
            verseHighlights={state.verseHighlights}
            scriptureNotes={state.scriptureNotes}
            onSelectIndex={setDailyIndex}
            onToggleComplete={toggleDailyComplete}
            onToggleVerseNumbers={() =>
              updateSettings({ showVerseNumbers: !state.settings.showVerseNumbers })
            }
            onToggleVerseHighlight={toggleVerseHighlight}
            onSaveScriptureNote={saveScriptureNote}
            onDeleteScriptureNote={deleteScriptureNote}
            onOpenImport={() => setActiveSection('import')}
            onOpenPrinciples={() => setActiveSection('principles')}
          />
        )}

        {state.activeSection === 'continuous' && (
          <Continuous90View
            days={continuousDays}
            currentDay={state.currentContinuousDay}
            completedDays={state.completedContinuousDays}
            fontSize={state.settings.fontSize}
            showStudyLens={state.settings.showStudyLens}
            scriptureNotes={state.scriptureNotes}
            onSelectDay={setCurrentContinuousDay}
            onToggleDayComplete={toggleContinuousDayComplete}
            onSaveScriptureNote={saveScriptureNote}
            onDeleteScriptureNote={deleteScriptureNote}
            onOpenImport={() => setActiveSection('import')}
            onOpenPrinciples={() => setActiveSection('principles')}
          />
        )}

        {state.activeSection === 'search' && (
          <BibleSearchView
            bible={activeFullBible}
            bookId={state.searchBookId}
            chapter={state.searchChapter}
            fontSize={state.settings.fontSize}
            showVerseNumbers={state.settings.showVerseNumbers}
            verseHighlights={state.verseHighlights}
            scriptureNotes={state.scriptureNotes}
            onSelectChapter={setSearchTarget}
            onToggleVerseNumbers={() =>
              updateSettings({ showVerseNumbers: !state.settings.showVerseNumbers })
            }
            onToggleVerseHighlight={toggleVerseHighlight}
            onSaveScriptureNote={saveScriptureNote}
            onDeleteScriptureNote={deleteScriptureNote}
            onOpenPrinciplesGuide={() => setActiveSection('principles')}
          />
        )}

        {state.activeSection === 'eschatology' && (
          <EschatologyView
            bible={activeFullBible}
            currentUnitId={state.currentEschatologyUnitId}
            completedUnitIds={state.completedEschatologyUnits}
            fontSize={state.settings.fontSize}
            verseHighlights={state.verseHighlights}
            scriptureNotes={state.scriptureNotes}
            onSelectUnit={setCurrentEschatologyUnitId}
            onToggleUnitComplete={toggleEschatologyUnitComplete}
            onToggleVerseHighlight={toggleVerseHighlight}
            onSaveScriptureNote={saveScriptureNote}
            onDeleteScriptureNote={deleteScriptureNote}
            onOpenPrinciplesGuide={() => setActiveSection('principles')}
            onOpenImport={() => setActiveSection('import')}
          />
        )}

        {state.activeSection === 'apologetics' && (
          <ApologeticsView
            bible={activeFullBible}
            apologeticsState={state.apologetics}
            fontSize={state.settings.fontSize}
            onUpdateApologetics={updateApologetics}
            onToggleBookmark={toggleApologeticsBookmark}
            onSetMastery={setApologeticsMastery}
            onTogglePathStep={toggleApologeticsPathStep}
            onSaveNote={saveApologeticsNote}
            onUpdateFlashcardProgress={updateFlashcardProgress}
            onImportPack={importApologeticsPack}
            onResetCustomPack={resetApologeticsCustomPack}
            onOpenPrinciplesGuide={() => setActiveSection('principles')}
          />
        )}

        {state.activeSection === 'principles' && <PrinciplesView />}

        {state.activeSection === 'import' && (
          <ImportView
            activeTranslation={activeFullBible?.translation}
            hasImportedFullBible={Boolean(state.importedFullBible)}
            hasImportedDaily={Boolean(state.importedDaily && state.importedDaily.length > 0)}
            importedContinuousCount={importedContinuousCount}
            verseHighlights={state.verseHighlights}
            scriptureNotes={state.scriptureNotes}
            onImportPayload={setImportedReadings}
            onResetImports={resetImportedReadings}
            onExportBackup={exportFullStudyBackup}
            onRestoreBackup={restoreFullStudyBackup}
            onDeleteScriptureNote={deleteScriptureNote}
            onJumpToChapter={(bId, ch) => {
              setSearchTarget(bId, ch);
              setActiveSection('search');
            }}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer
        className="border-t py-5"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div
          className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
          style={{ color: 'var(--text-muted)' }}
        >
          <span>
            Built-in full Bible: Literal Standard Version (LSV, CC BY-SA 4.0) · Progress saved locally.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveSection('search')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Bible & Search
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('eschatology')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Eschatology
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('apologetics')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Apologetics
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('principles')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              20 Principles
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('import')}
              className="hover:underline underline-offset-4 cursor-pointer"
            >
              Import Local Text
            </button>
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
