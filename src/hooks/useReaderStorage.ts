import { useCallback, useEffect, useState } from 'react';
import {
  ActiveSection,
  ApologeticsFlashcard,
  ApologeticsMasteryLevel,
  ApologeticsQuestion,
  ApologeticsUserState,
  ContinuousDayEntry,
  DailyReadingEntry,
  FlashcardReviewProgress,
  ReaderSettings,
  ReaderState,
  VerseHighlightColor,
} from '../types/reader';
import {
  clearImportedBibleData,
  ImportedBibleBooks,
  loadImportedBibleData,
  saveImportedBibleData,
} from '../utils/localBibleStore';

const STORAGE_KEY = 'nrsvue_reader_state_v1';

const DEFAULT_APOLOGETICS_STATE: ApologeticsUserState = {
  activeSubTab: 'bank',
  selectedTrack: 'all',
  selectedQuestionId: 'evil-problem-suffering',
  bookmarkedIds: [],
  masteryMap: {},
  completedPathStepIds: [],
  notesMap: {},
  flashcardProgress: {},
  customQuestions: [],
  customFlashcards: [],
};

const DEFAULT_STATE: ReaderState = {
  activeSection: 'daily',
  dailyIndex: 0,
  completedDailyIds: [],
  currentContinuousDay: 1,
  completedContinuousDays: [],
  searchBookId: 'john',
  searchChapter: 1,
  currentEschatologyUnitId: 'rev-1-3',
  completedEschatologyUnits: [],
  apologetics: DEFAULT_APOLOGETICS_STATE,
  verseHighlights: {},
  scriptureNotes: {},
  settings: {
    theme: 'light',
    fontSize: 'lg',
    showVerseNumbers: true,
    showStudyLens: true,
  },
  importedDaily: null,
  importedContinuous: null,
  importedFullBible: null,
};

function sanitizeApologeticsState(raw?: Partial<ApologeticsUserState>): ApologeticsUserState {
  if (!raw || typeof raw !== 'object') return DEFAULT_APOLOGETICS_STATE;
  return {
    activeSubTab:
      raw.activeSubTab === 'bank' ||
      raw.activeSubTab === 'paths' ||
      raw.activeSubTab === 'flashcards' ||
      raw.activeSubTab === 'simulator' ||
      raw.activeSubTab === 'notebook'
        ? raw.activeSubTab
        : DEFAULT_APOLOGETICS_STATE.activeSubTab,
    selectedTrack:
      raw.selectedTrack === 'all' ||
      raw.selectedTrack === 'evil-justice' ||
      raw.selectedTrack === 'existence-worldviews' ||
      raw.selectedTrack === 'scripture-canon' ||
      raw.selectedTrack === 'jesus-salvation' ||
      raw.selectedTrack === 'science-practical'
        ? raw.selectedTrack
        : 'all',
    selectedQuestionId:
      typeof raw.selectedQuestionId === 'string' && raw.selectedQuestionId
        ? raw.selectedQuestionId
        : DEFAULT_APOLOGETICS_STATE.selectedQuestionId,
    bookmarkedIds: Array.isArray(raw.bookmarkedIds)
      ? raw.bookmarkedIds.filter((id): id is string => typeof id === 'string')
      : [],
    masteryMap:
      raw.masteryMap && typeof raw.masteryMap === 'object' ? raw.masteryMap : {},
    completedPathStepIds: Array.isArray(raw.completedPathStepIds)
      ? raw.completedPathStepIds.filter((id): id is string => typeof id === 'string')
      : [],
    notesMap: raw.notesMap && typeof raw.notesMap === 'object' ? raw.notesMap : {},
    flashcardProgress:
      raw.flashcardProgress && typeof raw.flashcardProgress === 'object'
        ? raw.flashcardProgress
        : {},
    customQuestions: Array.isArray(raw.customQuestions) ? raw.customQuestions : [],
    customFlashcards: Array.isArray(raw.customFlashcards) ? raw.customFlashcards : [],
    customPackVersion:
      typeof raw.customPackVersion === 'string' ? raw.customPackVersion : undefined,
  };
}

function loadInitialState(): ReaderState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ReaderState>;
    return {
      activeSection:
        parsed.activeSection === 'daily' ||
        parsed.activeSection === 'continuous' ||
        parsed.activeSection === 'search' ||
        parsed.activeSection === 'eschatology' ||
        parsed.activeSection === 'apologetics' ||
        parsed.activeSection === 'principles' ||
        parsed.activeSection === 'import'
          ? parsed.activeSection
          : DEFAULT_STATE.activeSection,
      dailyIndex:
        typeof parsed.dailyIndex === 'number' && parsed.dailyIndex >= 0
          ? parsed.dailyIndex
          : DEFAULT_STATE.dailyIndex,
      completedDailyIds: Array.isArray(parsed.completedDailyIds)
        ? parsed.completedDailyIds.filter((id): id is string => typeof id === 'string')
        : [],
      currentContinuousDay:
        typeof parsed.currentContinuousDay === 'number' &&
        parsed.currentContinuousDay >= 1 &&
        parsed.currentContinuousDay <= 90
          ? parsed.currentContinuousDay
          : 1,
      completedContinuousDays: Array.isArray(parsed.completedContinuousDays)
        ? parsed.completedContinuousDays.filter(
            (d): d is number => typeof d === 'number' && d >= 1 && d <= 90
          )
        : [],
      searchBookId:
        typeof parsed.searchBookId === 'string' && parsed.searchBookId
          ? parsed.searchBookId
          : DEFAULT_STATE.searchBookId,
      searchChapter:
        typeof parsed.searchChapter === 'number' && parsed.searchChapter >= 1
          ? parsed.searchChapter
          : DEFAULT_STATE.searchChapter,
      currentEschatologyUnitId:
        typeof parsed.currentEschatologyUnitId === 'string' && parsed.currentEschatologyUnitId
          ? parsed.currentEschatologyUnitId
          : DEFAULT_STATE.currentEschatologyUnitId,
      completedEschatologyUnits: Array.isArray(parsed.completedEschatologyUnits)
        ? parsed.completedEschatologyUnits.filter((id): id is string => typeof id === 'string')
        : [],
      apologetics: sanitizeApologeticsState(parsed.apologetics),
      verseHighlights:
        parsed.verseHighlights && typeof parsed.verseHighlights === 'object'
          ? parsed.verseHighlights
          : {},
      scriptureNotes:
        parsed.scriptureNotes && typeof parsed.scriptureNotes === 'object'
          ? parsed.scriptureNotes
          : {},
      settings: {
        theme:
          parsed.settings?.theme === 'light' ||
          parsed.settings?.theme === 'sepia' ||
          parsed.settings?.theme === 'dark'
            ? parsed.settings.theme
            : DEFAULT_STATE.settings.theme,
        fontSize:
          parsed.settings?.fontSize === 'sm' ||
          parsed.settings?.fontSize === 'base' ||
          parsed.settings?.fontSize === 'lg' ||
          parsed.settings?.fontSize === 'xl'
            ? parsed.settings.fontSize
            : DEFAULT_STATE.settings.fontSize,
        showVerseNumbers:
          typeof parsed.settings?.showVerseNumbers === 'boolean'
            ? parsed.settings.showVerseNumbers
            : DEFAULT_STATE.settings.showVerseNumbers,
        showStudyLens:
          typeof parsed.settings?.showStudyLens === 'boolean'
            ? parsed.settings.showStudyLens
            : DEFAULT_STATE.settings.showStudyLens,
      },
      importedDaily: null,
      importedContinuous: null,
      importedFullBible: null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useReaderStorage() {
  const [state, setState] = useState<ReaderState>(loadInitialState);

  useEffect(() => {
    let active = true;
    loadImportedBibleData().then((stored) => {
      if (!active || !stored) return;
      if (stored.daily || stored.continuous || stored.fullBible) {
        setState((prev) => ({
          ...prev,
          importedDaily: stored.daily ?? prev.importedDaily,
          importedContinuous: stored.continuous ?? prev.importedContinuous,
          importedFullBible: stored.fullBible ?? prev.importedFullBible,
        }));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.settings.theme);
    if (state.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.settings.theme]);

  useEffect(() => {
    try {
      const compactState = {
        activeSection: state.activeSection,
        dailyIndex: state.dailyIndex,
        completedDailyIds: state.completedDailyIds,
        currentContinuousDay: state.currentContinuousDay,
        completedContinuousDays: state.completedContinuousDays,
        searchBookId: state.searchBookId,
        searchChapter: state.searchChapter,
        currentEschatologyUnitId: state.currentEschatologyUnitId,
        completedEschatologyUnits: state.completedEschatologyUnits,
        apologetics: state.apologetics,
        verseHighlights: state.verseHighlights,
        scriptureNotes: state.scriptureNotes,
        settings: state.settings,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compactState));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [
    state.activeSection,
    state.dailyIndex,
    state.completedDailyIds,
    state.currentContinuousDay,
    state.completedContinuousDays,
    state.searchBookId,
    state.searchChapter,
    state.currentEschatologyUnitId,
    state.completedEschatologyUnits,
    state.apologetics,
    state.verseHighlights,
    state.scriptureNotes,
    state.settings,
  ]);

  const setActiveSection = useCallback((section: ActiveSection) => {
    setState((prev) => ({ ...prev, activeSection: section }));
  }, []);

  const setDailyIndex = useCallback((index: number) => {
    setState((prev) => ({ ...prev, dailyIndex: Math.max(0, index) }));
  }, []);

  const toggleDailyComplete = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.completedDailyIds.includes(id);
      return {
        ...prev,
        completedDailyIds: exists
          ? prev.completedDailyIds.filter((item) => item !== id)
          : [...prev.completedDailyIds, id],
      };
    });
  }, []);

  const setCurrentContinuousDay = useCallback((day: number) => {
    const clamped = Math.min(90, Math.max(1, day));
    setState((prev) => ({ ...prev, currentContinuousDay: clamped }));
  }, []);

  const toggleContinuousDayComplete = useCallback((day: number) => {
    setState((prev) => {
      const exists = prev.completedContinuousDays.includes(day);
      const updated = exists
        ? prev.completedContinuousDays.filter((d) => d !== day)
        : [...prev.completedContinuousDays, day].sort((a, b) => a - b);
      return {
        ...prev,
        completedContinuousDays: updated,
      };
    });
  }, []);

  const setCurrentEschatologyUnitId = useCallback((unitId: string) => {
    setState((prev) => ({ ...prev, currentEschatologyUnitId: unitId }));
  }, []);

  const toggleEschatologyUnitComplete = useCallback((unitId: string) => {
    setState((prev) => {
      const exists = prev.completedEschatologyUnits.includes(unitId);
      return {
        ...prev,
        completedEschatologyUnits: exists
          ? prev.completedEschatologyUnits.filter((id) => id !== unitId)
          : [...prev.completedEschatologyUnits, unitId],
      };
    });
  }, []);

  const updateApologetics = useCallback((partial: Partial<ApologeticsUserState>) => {
    setState((prev) => ({
      ...prev,
      apologetics: { ...prev.apologetics, ...partial },
    }));
  }, []);

  const toggleApologeticsBookmark = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.apologetics.bookmarkedIds.includes(questionId);
      return {
        ...prev,
        apologetics: {
          ...prev.apologetics,
          bookmarkedIds: exists
            ? prev.apologetics.bookmarkedIds.filter((id) => id !== questionId)
            : [...prev.apologetics.bookmarkedIds, questionId],
        },
      };
    });
  }, []);

  const setApologeticsMastery = useCallback(
    (questionId: string, level: ApologeticsMasteryLevel) => {
      setState((prev) => ({
        ...prev,
        apologetics: {
          ...prev.apologetics,
          masteryMap: {
            ...prev.apologetics.masteryMap,
            [questionId]: level,
          },
        },
      }));
    },
    []
  );

  const toggleApologeticsPathStep = useCallback((stepId: string) => {
    setState((prev) => {
      const exists = prev.apologetics.completedPathStepIds.includes(stepId);
      return {
        ...prev,
        apologetics: {
          ...prev.apologetics,
          completedPathStepIds: exists
            ? prev.apologetics.completedPathStepIds.filter((id) => id !== stepId)
            : [...prev.apologetics.completedPathStepIds, stepId],
        },
      };
    });
  }, []);

  const saveApologeticsNote = useCallback(
    (questionId: string, note: string, highlightedTakeaway: string) => {
      setState((prev) => ({
        ...prev,
        apologetics: {
          ...prev.apologetics,
          notesMap: {
            ...prev.apologetics.notesMap,
            [questionId]: {
              questionId,
              note,
              highlightedTakeaway,
              updatedAt: new Date().toISOString().slice(0, 10),
            },
          },
        },
      }));
    },
    []
  );

  const updateFlashcardProgress = useCallback(
    (cardId: string, progress: FlashcardReviewProgress) => {
      setState((prev) => ({
        ...prev,
        apologetics: {
          ...prev.apologetics,
          flashcardProgress: {
            ...prev.apologetics.flashcardProgress,
            [cardId]: progress,
          },
        },
      }));
    },
    []
  );

  const importApologeticsPack = useCallback(
    (payload: {
      questions?: ApologeticsQuestion[];
      flashcards?: ApologeticsFlashcard[];
      version?: string;
    }) => {
      setState((prev) => ({
        ...prev,
        apologetics: {
          ...prev.apologetics,
          customQuestions: payload.questions ?? prev.apologetics.customQuestions,
          customFlashcards: payload.flashcards ?? prev.apologetics.customFlashcards,
          customPackVersion: payload.version ?? new Date().toISOString().slice(0, 10),
        },
      }));
    },
    []
  );

  const resetApologeticsCustomPack = useCallback(() => {
    setState((prev) => ({
      ...prev,
      apologetics: {
        ...prev.apologetics,
        customQuestions: [],
        customFlashcards: [],
        customPackVersion: undefined,
      },
    }));
  }, []);

  const updateSettings = useCallback((partial: Partial<ReaderSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  }, []);

  const setImportedReadings = useCallback(
    (payload: {
      daily?: DailyReadingEntry[];
      continuous?: Record<number, ContinuousDayEntry>;
      fullBible?: ImportedBibleBooks;
    }) => {
      setState((prev) => {
        const nextDaily = payload.daily ?? prev.importedDaily;
        const nextContinuous = payload.continuous
          ? { ...(prev.importedContinuous ?? {}), ...payload.continuous }
          : prev.importedContinuous;
        const nextFullBible = payload.fullBible ?? prev.importedFullBible;

        saveImportedBibleData({
          daily: nextDaily,
          continuous: nextContinuous,
          fullBible: nextFullBible,
        });

        return {
          ...prev,
          importedDaily: nextDaily,
          importedContinuous: nextContinuous,
          importedFullBible: nextFullBible,
          dailyIndex: payload.daily ? 0 : prev.dailyIndex,
        };
      });
    },
    []
  );

  const resetImportedReadings = useCallback(() => {
    clearImportedBibleData();
    setState((prev) => ({
      ...prev,
      importedDaily: null,
      importedContinuous: null,
      importedFullBible: null,
      dailyIndex: 0,
    }));
  }, []);

  const setSearchTarget = useCallback((bookId: string, chapter: number) => {
    setState((prev) => ({
      ...prev,
      searchBookId: bookId,
      searchChapter: Math.max(1, chapter),
    }));
  }, []);

  const toggleVerseHighlight = useCallback(
    (refKey: string, color: VerseHighlightColor = 'amber') => {
      setState((prev) => {
        const current = prev.verseHighlights[refKey];
        const nextHighlights = { ...prev.verseHighlights };
        if (current === color) {
          delete nextHighlights[refKey];
        } else {
          nextHighlights[refKey] = color;
        }
        return {
          ...prev,
          verseHighlights: nextHighlights,
        };
      });
    },
    []
  );

  const saveScriptureNote = useCallback((refKey: string, label: string, note: string) => {
    setState((prev) => {
      const trimmed = note.trim();
      const nextNotes = { ...prev.scriptureNotes };
      if (!trimmed) {
        delete nextNotes[refKey];
      } else {
        nextNotes[refKey] = {
          refKey,
          label,
          note: trimmed,
          updatedAt: new Date().toISOString().slice(0, 10),
        };
      }
      return {
        ...prev,
        scriptureNotes: nextNotes,
      };
    });
  }, []);

  const deleteScriptureNote = useCallback((refKey: string) => {
    setState((prev) => {
      const nextNotes = { ...prev.scriptureNotes };
      delete nextNotes[refKey];
      return {
        ...prev,
        scriptureNotes: nextNotes,
      };
    });
  }, []);

  const exportFullStudyBackup = useCallback(() => {
    return JSON.stringify(
      {
        format: 'nrsvue-reader-study-backup-v1',
        exportedAt: new Date().toISOString(),
        data: {
          dailyIndex: state.dailyIndex,
          completedDailyIds: state.completedDailyIds,
          currentContinuousDay: state.currentContinuousDay,
          completedContinuousDays: state.completedContinuousDays,
          searchBookId: state.searchBookId,
          searchChapter: state.searchChapter,
          currentEschatologyUnitId: state.currentEschatologyUnitId,
          completedEschatologyUnits: state.completedEschatologyUnits,
          apologetics: state.apologetics,
          verseHighlights: state.verseHighlights,
          scriptureNotes: state.scriptureNotes,
          settings: state.settings,
        },
      },
      null,
      2
    );
  }, [state]);

  const restoreFullStudyBackup = useCallback((rawJson: string) => {
    const parsed = JSON.parse(rawJson) as {
      format?: string;
      data?: Partial<ReaderState>;
    };
    const data = parsed.data ?? (parsed as unknown as Partial<ReaderState>);
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid study backup JSON format.');
    }

    setState((prev) => ({
      ...prev,
      dailyIndex: typeof data.dailyIndex === 'number' ? data.dailyIndex : prev.dailyIndex,
      completedDailyIds: Array.isArray(data.completedDailyIds)
        ? data.completedDailyIds
        : prev.completedDailyIds,
      currentContinuousDay:
        typeof data.currentContinuousDay === 'number'
          ? Math.min(90, Math.max(1, data.currentContinuousDay))
          : prev.currentContinuousDay,
      completedContinuousDays: Array.isArray(data.completedContinuousDays)
        ? data.completedContinuousDays
        : prev.completedContinuousDays,
      searchBookId: typeof data.searchBookId === 'string' ? data.searchBookId : prev.searchBookId,
      searchChapter: typeof data.searchChapter === 'number' ? data.searchChapter : prev.searchChapter,
      currentEschatologyUnitId:
        typeof data.currentEschatologyUnitId === 'string'
          ? data.currentEschatologyUnitId
          : prev.currentEschatologyUnitId,
      completedEschatologyUnits: Array.isArray(data.completedEschatologyUnits)
        ? data.completedEschatologyUnits
        : prev.completedEschatologyUnits,
      apologetics: data.apologetics
        ? sanitizeApologeticsState(data.apologetics)
        : prev.apologetics,
      verseHighlights:
        data.verseHighlights && typeof data.verseHighlights === 'object'
          ? data.verseHighlights
          : prev.verseHighlights,
      scriptureNotes:
        data.scriptureNotes && typeof data.scriptureNotes === 'object'
          ? data.scriptureNotes
          : prev.scriptureNotes,
      settings: data.settings ? { ...prev.settings, ...data.settings } : prev.settings,
    }));
  }, []);

  return {
    state,
    setActiveSection,
    setDailyIndex,
    toggleDailyComplete,
    setCurrentContinuousDay,
    toggleContinuousDayComplete,
    setSearchTarget,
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
    toggleVerseHighlight,
    saveScriptureNote,
    deleteScriptureNote,
    exportFullStudyBackup,
    restoreFullStudyBackup,
    updateSettings,
    setImportedReadings,
    resetImportedReadings,
  };
}
