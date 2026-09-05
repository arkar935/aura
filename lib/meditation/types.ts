export type TraditionType = 'zen' | 'theravada' | 'comparative';

export type MeditationViewMode = 'practice' | 'study';

export interface PaliOrJapaneseTerm {
  term: string;
  script: string;
  transliteration?: string;
  definition: string;
}

export interface MeditationStep {
  id: string;
  stepNumber: number;
  title: string;
  tradition: TraditionType;
  traditionLabel: string;
  instruction: string;
  subtext: string;
  durationSeconds: number; // default duration in practice mode
  breathingPace: 'slow' | 'natural' | 'open' | 'noting';
  keyConcept: string;
  paliOrJapaneseTerm?: PaliOrJapaneseTerm;
}

export interface QuoteOrVerse {
  author: string;
  source: string;
  text: string;
}

export interface TraditionPerspective {
  traditionName: string;
  lineageOrigin: string;
  coreConcept: string;
  canonicalBasis: string;
  practicalMethod: string;
  philosophicalAim: string;
  primaryKeyTerms: PaliOrJapaneseTerm[];
  quotes: QuoteOrVerse[];
}

export interface ComparativeSynthesis {
  epistemologicalComparison: string;
  convergentInsights: string[];
  divergentNuances: string[];
  scholarlyNote: string;
}

/**
 * Deep Study Section essays and comparative scholarship.
 * English essays provide the comprehensive academic and textual analysis.
 * Localized Burmese perspectives, canonical scriptures, comparative analyses,
 * and practice steps are served dynamically via lib/i18n/dictionaries.ts (meditation.modules).
 */
export interface StudySection {
  title: string;
  subtitle: string;
  overview: string;
  zenPerspective: TraditionPerspective;
  theravadaPerspective: TraditionPerspective;
  comparativeSynthesis: ComparativeSynthesis;
}

export interface MeditationModule {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  estimatedMinutes: number;
  zenFocus: string;
  theravadaFocus: string;
  chimeStyle: 'zen_rin' | 'burmese_kyeezee' | 'temple_bell';
  recommendedBinauralFreq: number; // e.g. 8.5 Hz (Alpha)
  studyData: StudySection;
  practiceSteps: MeditationStep[];
}

export interface MeditationPacerState {
  isActive: boolean;
  viewMode: MeditationViewMode;
  currentModuleId: string;
  currentStepIndex: number;
  isPaused: boolean;
  stepSecondsRemaining: number;
  stepTotalSeconds: number;
  totalSessionSecondsElapsed: number;
  autoAdvance: boolean;
  soundEnabled: boolean;
  breathingRhythm: 'inhale' | 'hold' | 'exhale' | 'rest';
}
