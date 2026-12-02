import { ImportedBibleBooks } from '../utils/localBibleStore';

export type ReadingTheme = 'light' | 'sepia' | 'dark';

export type FontSizeOption = 'sm' | 'base' | 'lg' | 'xl';

export type ActiveSection =
  | 'daily'
  | 'continuous'
  | 'search'
  | 'eschatology'
  | 'apologetics'
  | 'principles'
  | 'import';

export interface VerseSegment {
  verse?: number;
  text: string;
}

export interface InterpretiveNotes {
  ancientWorldAndSetting: string;
  genreAndIntent: string;
  languagesAndDevices: string;
  canonicalAndCovenant: string;
  textualAndTranslation: string;
  principleIds: number[];
}

export interface DailyReadingEntry {
  id: string;
  dayNumber: number;
  title: string;
  reference: string;
  genre: string;
  covenantEra: string;
  paragraphs: VerseSegment[][];
  notes: InterpretiveNotes;
  isSample: boolean;
  sourceLabel?: string;
}

export interface ContinuousDayEntry {
  day: number;
  title: string;
  reference: string;
  era: string;
  genre: string;
  covenantContext: string;
  proseParagraphs: string[];
  notes: InterpretiveNotes;
  isSample: boolean;
  sourceLabel?: string;
}

export type PrincipleCategory =
  | 'Historical & Cultural World'
  | 'Literary & Linguistic Craft'
  | 'Canonical & Covenantal Story'
  | 'Application & Textual Integrity';

export interface InterpretationPrinciple {
  id: number;
  title: string;
  summary: string;
  detail: string;
  category: PrincipleCategory;
}

export type ApologeticsTrackId =
  | 'evil-justice'
  | 'existence-worldviews'
  | 'scripture-canon'
  | 'jesus-salvation'
  | 'science-practical';

export type ApologeticsMasteryLevel = 'unstarted' | 'practicing' | 'mastered';

export interface ApologeticsScriptureAnchor {
  label: string;
  bookId: string;
  bookName: string;
  chapter: number;
  startVerse: number;
  endVerse: number;
  contextExplanation: string;
  originalLanguageNote?: string;
  historicalEvidenceNote?: string;
  principleIds: number[];
}

export interface ApologeticsArgumentStep {
  stepNumber: number;
  claim: string;
  rationale: string;
  principleIds: number[];
}

export interface ApologeticsCounterObjection {
  steelManObjection: string;
  directResponse: string;
  principleIds: number[];
}

export interface ApologeticsPerspective {
  positionTitle: string;
  summary: string;
  proponentsOrTradition: string;
}

export interface ApologeticsVideoResource {
  title: string;
  speaker: string;
  channel: string;
  url: string;
  note?: string;
}

export interface ApologeticsQuestion {
  id: string;
  trackId: ApologeticsTrackId;
  question: string;
  shortTitle: string;
  postureNote: string;
  sixtySecondSummary: {
    objectionFraming: string;
    coreResponse: string;
  };
  argumentSteps: ApologeticsArgumentStep[];
  principleProofs: {
    principleId: number;
    howItProvesPoint: string;
  }[];
  scripturalAnchors: ApologeticsScriptureAnchor[];
  counterObjections: ApologeticsCounterObjection[];
  intraTraditionPerspectives: ApologeticsPerspective[];
  scholarlySources: string[];
  videoResources?: ApologeticsVideoResource[];
  updatedAt: string;
}

export interface ApologeticsStudyStep {
  id: string;
  title: string;
  questionId: string;
  focusPrompt: string;
  reflectionQuestion: string;
}

export interface ApologeticsStudyPath {
  id: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  principleFocus: number[];
  steps: ApologeticsStudyStep[];
}

export type ApologeticsCardCategory =
  | 'Core Objection'
  | 'Key Term'
  | 'Logical Fallacy'
  | 'Anchor Passage';

export interface ApologeticsFlashcard {
  id: string;
  category: ApologeticsCardCategory;
  trackId: ApologeticsTrackId;
  front: string;
  back: string;
  principleIds: number[];
  anchorRef?: {
    label: string;
    bookId: string;
    chapter: number;
    startVerse: number;
    endVerse: number;
  };
}

export interface FlashcardReviewProgress {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: number;
  lastReviewedAt: number;
}

export interface ScenarioResponseOption {
  id: string;
  approachLabel: string;
  responseText: string;
  clarityNote: string;
  toneFeedback: string;
  blindSpots: string;
  principleIds: number[];
  isBalanced: boolean;
}

export interface ApologeticsScenario {
  id: string;
  trackId: ApologeticsTrackId;
  title: string;
  setting: string;
  initialPrompt: string;
  followUpPushback: string;
  followUpGuidance: string;
  options: ScenarioResponseOption[];
  principleIds: number[];
}

export interface ApologeticsNoteEntry {
  questionId: string;
  note: string;
  highlightedTakeaway: string;
  updatedAt: string;
}

export interface ApologeticsUserState {
  activeSubTab: 'bank' | 'paths' | 'flashcards' | 'simulator' | 'notebook';
  selectedTrack: ApologeticsTrackId | 'all';
  selectedQuestionId: string;
  bookmarkedIds: string[];
  masteryMap: Record<string, ApologeticsMasteryLevel>;
  completedPathStepIds: string[];
  notesMap: Record<string, ApologeticsNoteEntry>;
  flashcardProgress: Record<string, FlashcardReviewProgress>;
  customQuestions: ApologeticsQuestion[];
  customFlashcards: ApologeticsFlashcard[];
  customPackVersion?: string;
}

export type VerseHighlightColor = 'warm' | 'sage' | 'amber';

export interface ScriptureNoteEntry {
  refKey: string;
  label: string;
  note: string;
  updatedAt: string;
}

export interface LexiconTerm {
  id: string;
  transliteration: string;
  originalScript: string;
  language: 'Hebrew' | 'Aramaic' | 'Greek';
  gloss: string;
  semanticNuance: string;
  translationPitfall: string;
  keywords: string[];
  anchors: {
    label: string;
    bookId: string;
    chapter: number;
    verse: number;
  }[];
}

export interface ReaderSettings {
  theme: ReadingTheme;
  fontSize: FontSizeOption;
  showVerseNumbers: boolean;
  showStudyLens: boolean;
}

export interface ReaderState {
  activeSection: ActiveSection;
  dailyIndex: number;
  completedDailyIds: string[];
  currentContinuousDay: number;
  completedContinuousDays: number[];
  searchBookId: string;
  searchChapter: number;
  currentEschatologyUnitId: string;
  completedEschatologyUnits: string[];
  apologetics: ApologeticsUserState;
  verseHighlights: Record<string, VerseHighlightColor>;
  scriptureNotes: Record<string, ScriptureNoteEntry>;
  settings: ReaderSettings;
  importedDaily: DailyReadingEntry[] | null;
  importedContinuous: Record<number, ContinuousDayEntry> | null;
  importedFullBible: ImportedBibleBooks | null;
}
