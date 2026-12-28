/**
 * Shared TypeScript types and app-wide constants for Raftaar Typing Hub.
 */
export type Language = "english" | "hindi";

export type Track = "beginner" | "advance";

// "disabled" blocks Backspace completely; "current-word" allows editing only the active word
export type BackspaceMode = "disabled" | "current-word";

export type QualificationStatus = "QUALIFIED" | "NOT QUALIFIED";

// Classification used in scoring and color-coded result breakdown
export type WordComparisonKind =
  | "correct"
  | "half-mistake"
  | "full-mistake"
  | "omission"
  | "extra";

export interface PassageLevel {
  level: number; // 1..20
  language: Language;
  track: Track;
  title: string;
  text: string;
  /** When true, each auto-loop repeat starts on a new line and requires pressing Enter */
  loopWithNewline?: boolean;
}

export interface TestSettings {
  durationMinutes: number; // 1, 2, 5, 10, 15, 30, or custom (1..60)
  isCustomDuration: boolean;
  backspaceMode: BackspaceMode;
  wordHighlight: boolean;
  // Auto-scroll is always ON per requirement
}

export interface WordComparisonItem {
  kind: WordComparisonKind;
  expected?: string;
  typed?: string;
  reason?: string;
}

export interface TypingResult {
  id: string;
  timestamp: string; // ISO string
  language: Language;
  track: Track;
  level: number;
  levelTitle: string;
  durationMinutes: number;
  elapsedSeconds: number;
  backspaceMode: BackspaceMode;
  wordHighlight: boolean;
  totalWordsTyped: number;
  correctWords: number;
  omissions: number;
  fullMistakes: number;
  halfMistakes: number;
  extraWords: number;
  backspaceCount: number;
  grossSpeed: number; // words/min
  netWpm: number; // net words/min
  accuracy: number; // percentage 0..100
  qualifyTargetWpm: number; // 25 for Hindi, 30 for English
  status: QualificationStatus;
  comparison: WordComparisonItem[];
}

export interface LevelProgress {
  attempts: number;
  bestNetWpm: number;
  bestGrossWpm: number;
  bestAccuracy: number;
  qualified: boolean;
  lastPlayedAt: string;
}

// Minimum net WPM required to mark a test as QUALIFIED
export const QUALIFY_WPM: Record<Language, number> = {
  hindi: 25,
  english: 30,
};

// Quick duration buttons shown on the Level Dashboard
export const PRESET_DURATIONS = [1, 2, 5, 10, 15, 30] as const;

// Maximum completed tests retained in localStorage history
export const MAX_HISTORY_ITEMS = 30;
