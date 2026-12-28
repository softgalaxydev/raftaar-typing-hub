import {
  Language,
  LevelProgress,
  MAX_HISTORY_ITEMS,
  Track,
  TypingResult,
} from "./types";

/**
 * LocalStorage helpers for persisting test history, best level progress, and theme.
 * All functions guard against SSR (typeof window === "undefined") and disabled storage.
 */
const HISTORY_KEY = "raftaar-typing-hub:history:v1";
const PROGRESS_KEY = "raftaar-typing-hub:progress:v1";
const THEME_KEY = "raftaar-typing-hub:theme:v1";

export type ProgressMap = Record<string, LevelProgress>;

/** Unique storage key for a specific level (e.g. "hindi:advance:12"). */
export function makeLevelKey(
  language: Language,
  track: Track,
  level: number
): string {
  return `${language}:${track}:${level}`;
}

/** Loads saved test history (newest first). */
export function loadHistory(): TypingResult[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Trims to MAX_HISTORY_ITEMS and persists; strips old breakdowns if quota is full. */
function saveHistory(items: TypingResult[]): TypingResult[] {
  const trimmed = items.slice(0, MAX_HISTORY_ITEMS);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
    } catch {
      // Storage quota fallback: strip detailed comparison arrays from older items
      const compact = trimmed.map((item, idx) =>
        idx >= 10 ? { ...item, comparison: [] } : item
      );
      try {
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(compact));
      } catch {
        // Ignore if storage is disabled
      }
    }
  }
  return trimmed;
}

/** Prepends a new completed test result to history and returns the updated list. */
export function appendHistoryItem(result: TypingResult): TypingResult[] {
  const current = loadHistory();
  return saveHistory([result, ...current]);
}

/** Deletes all saved test history entries from localStorage. */
export function clearHistoryStorage(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore
  }
}

/** Loads best WPM/accuracy stats per level. */
export function loadProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/** Updates stored best scores and qualification flag for a completed level. */
export function updateLevelProgress(result: TypingResult): ProgressMap {
  const current = loadProgress();
  const key = makeLevelKey(result.language, result.track, result.level);
  const existing = current[key];

  const updated: LevelProgress = {
    attempts: (existing?.attempts ?? 0) + 1,
    bestNetWpm: Math.max(existing?.bestNetWpm ?? 0, result.netWpm),
    bestGrossWpm: Math.max(existing?.bestGrossWpm ?? 0, result.grossSpeed),
    bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, result.accuracy),
    qualified: Boolean(existing?.qualified || result.status === "QUALIFIED"),
    lastPlayedAt: result.timestamp,
  };

  const next = { ...current, [key]: updated };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }

  return next;
}

/** Reads saved light/dark theme preference (defaults to "light"). */
export function loadTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Ignore
  }
  return "light";
}

/** Saves the user's light/dark theme preference. */
export function saveTheme(theme: "light" | "dark"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}
