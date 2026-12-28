"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import {
  Language,
  TestSettings,
  Track,
  TypingResult,
} from "@/lib/types";
import { getPassage, getPassages } from "@/data/passages";
import {
  appendHistoryItem,
  clearHistoryStorage,
  loadHistory,
  loadProgress,
  loadTheme,
  ProgressMap,
  saveTheme,
  updateLevelProgress,
} from "@/lib/storage";
import { LanguageHome } from "./LanguageHome";
import { LevelDashboard } from "./LevelDashboard";
import { TypingArena } from "./TypingArena";
import { ResultView } from "./ResultView";
import { HistoryView } from "./HistoryView";
import { HistoryIcon, KeyboardIcon, MoonIcon, SunIcon } from "./Icons";

/**
 * Root client shell for Raftaar Typing Hub.
 * Manages active screen routing, selected language/track/level, settings,
 * localStorage history/progress sync, light/dark theme, and fullscreen mode.
 */
type ActiveView = "home" | "dashboard" | "typing" | "result" | "history";

// Default test settings when the user opens the website (15 min, current-word backspace)
const DEFAULT_SETTINGS: TestSettings = {
  durationMinutes: 15,
  isCustomDuration: false,
  backspaceMode: "current-word",
  wordHighlight: true,
};

// Used with useSyncExternalStore to avoid React hydration mismatches for localStorage values
const emptySubscribe = () => () => {};

/** Requests browser fullscreen mode (ignored cleanly if browser blocks it). */
function enterFullscreen(): void {
  if (typeof document === "undefined") return;
  try {
    if (document.fullscreenElement) return;
    const el = document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {
        // Ignore if browser blocks or doesn't support fullscreen
      });
    }
  } catch {
    // Ignore
  }
}

/** Exits browser fullscreen mode when returning to the Home screen. */
function exitFullscreen(): void {
  if (typeof document === "undefined") return;
  try {
    if (!document.fullscreenElement) return;
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {
        // Ignore
      });
    }
  } catch {
    // Ignore
  }
}

export function TypingApp() {
  // True only after client hydration so server & initial client HTML always match
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Navigation & test session state
  const [view, setView] = useState<ActiveView>("home");
  const [returnView, setReturnView] = useState<ActiveView>("home"); // remembers where History "Back" returns
  const [language, setLanguage] = useState<Language>("hindi");
  const [track, setTrack] = useState<Track>("beginner");
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [settings, setSettings] = useState<TestSettings>(DEFAULT_SETTINGS);
  const [theme, setTheme] = useState<"light" | "dark">(() => loadTheme());

  // Persisted history/progress and current test result
  const [history, setHistory] = useState<TypingResult[]>(() => loadHistory());
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [activeResult, setActiveResult] = useState<TypingResult | null>(null);
  const [arenaInstanceKey, setArenaInstanceKey] = useState(0); // bumped to cleanly reset TypingArena on retry/restart

  const visibleHistory = isClient ? history : [];
  const visibleProgress = isClient ? progress : {};
  const visibleTheme = isClient ? theme : "light";

  // Synchronize external DOM theme class with React state
  useEffect(() => {
    document.documentElement.classList.toggle("dark", visibleTheme === "dark");
  }, [visibleTheme]);

  const goToHome = () => {
    exitFullscreen();
    setView("home");
  };

  const openHistoryFrom = (origin: ActiveView) => {
    enterFullscreen();
    if (origin !== "history") {
      setReturnView(origin);
    }
    setView("history");
  };

  const toggleTheme = () => {
    const next = visibleTheme === "light" ? "dark" : "light";
    setTheme(next);
    saveTheme(next);
  };

  const handleSelectLanguage = (lang: Language) => {
    enterFullscreen();
    setLanguage(lang);
    setTrack("beginner");
    setView("dashboard");
  };

  const handleStartLevel = (level: number) => {
    enterFullscreen();
    setSelectedLevel(level);
    setArenaInstanceKey((k) => k + 1);
    setView("typing");
  };

  // Save completed test to history & best-score progress, then open Result screen
  const handleFinishTest = useCallback((result: TypingResult) => {
    const updatedHistory = appendHistoryItem(result);
    const updatedProgress = updateLevelProgress(result);
    setHistory(updatedHistory);
    setProgress(updatedProgress);
    setActiveResult(result);
    setView("result");
  }, []);

  const handleClearHistory = () => {
    clearHistoryStorage();
    setHistory([]);
  };

  const handleInspectHistoryItem = (item: TypingResult) => {
    enterFullscreen();
    setLanguage(item.language);
    setTrack(item.track);
    setSelectedLevel(item.level);
    setActiveResult(item);
    setView("result");
  };

  const activePassage = getPassage(language, track, selectedLevel);
  const isTypingView = view === "typing";
  const isDashboardView = view === "dashboard";
  const isFullHeightView = isTypingView || isDashboardView;
  const isTintedLightView =
    view === "home" ||
    view === "dashboard" ||
    view === "result" ||
    view === "history";

  return (
    <div
      className={`flex flex-col ${
        isTypingView
          ? "h-screen overflow-hidden bg-gradient-to-br from-slate-200 via-slate-100 to-indigo-100/70 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950"
          : isDashboardView
          ? "min-h-screen lg:h-screen lg:overflow-hidden bg-gradient-to-br from-slate-200 via-slate-100 to-indigo-100/70 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950"
          : isTintedLightView
          ? "min-h-screen bg-gradient-to-br from-slate-200 via-slate-100 to-indigo-100/60 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950"
          : "min-h-screen"
      }`}
    >
      {/* Persistent Clean Header (hidden on Typing screen because TypingArena renders a single unified header) */}
      {!isTypingView && (
        <header className="sticky top-0 z-30 shrink-0 border-b-2 border-indigo-200/80 dark:border-b dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/90 shadow-[0_3px_14px_rgba(30,41,59,0.08)] dark:shadow-none backdrop-blur-md">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goToHome}
                aria-label="Go to Raftaar Typing Hub home"
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 hover:scale-105 transition-transform cursor-pointer shrink-0"
              >
                <KeyboardIcon className="w-5 h-5" />
              </button>
              <div className="text-left leading-tight">
                <button
                  type="button"
                  onClick={goToHome}
                  className="block text-base font-extrabold tracking-tight text-slate-900 dark:text-white hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors cursor-pointer"
                >
                  Raftaar Typing Hub
                </button>
                <a
                  href="https://dhivixa.blogspot.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[11px] font-semibold text-indigo-700/90 dark:text-slate-400 hover:text-indigo-800 dark:hover:text-indigo-300 hover:underline underline-offset-2 transition-colors"
                >
                  By: Dhivixa Technologies
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openHistoryFrom(view)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold border-[1.5px] dark:border shadow-sm dark:shadow-none transition-colors cursor-pointer ${
                  view === "history"
                    ? "bg-indigo-600 border-indigo-700 dark:border-indigo-600 text-white"
                    : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <HistoryIcon className="w-4 h-4" />
                <span className="hidden sm:inline">History</span>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl border-[1.5px] dark:border border-indigo-300 dark:border-slate-800 bg-indigo-50/70 dark:bg-slate-900 text-indigo-700 dark:text-slate-300 hover:bg-indigo-100 dark:hover:bg-slate-800 shadow-sm dark:shadow-none transition-colors cursor-pointer"
              >
                {visibleTheme === "dark" ? (
                  <SunIcon className="w-4 h-4" />
                ) : (
                  <MoonIcon className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Active View */}
      <main
        className={
          isTypingView
            ? "flex-1 min-h-0 flex flex-col"
            : isDashboardView
            ? "flex-1 lg:min-h-0 flex flex-col"
            : "flex-1"
        }
      >
        {view === "home" && (
          <LanguageHome
            progress={visibleProgress}
            history={visibleHistory}
            onSelectLanguage={handleSelectLanguage}
            onOpenHistory={() => openHistoryFrom("home")}
          />
        )}

        {view === "dashboard" && (
          <LevelDashboard
            language={language}
            track={track}
            settings={settings}
            progress={visibleProgress}
            onBackHome={goToHome}
            onChangeLanguage={(lang) => setLanguage(lang)}
            onChangeTrack={(t) => setTrack(t)}
            onChangeSettings={setSettings}
            onStartLevel={handleStartLevel}
          />
        )}

        {view === "typing" && (
          <TypingArena
            key={`${language}-${track}-${selectedLevel}-${arenaInstanceKey}`}
            passage={activePassage}
            settings={settings}
            theme={visibleTheme}
            onToggleTheme={toggleTheme}
            onEnsureFullscreen={enterFullscreen}
            onExit={() => {
              enterFullscreen();
              setView("dashboard");
            }}
            onToggleWordHighlight={() =>
              setSettings((prev) => ({
                ...prev,
                wordHighlight: !prev.wordHighlight,
              }))
            }
            onFinish={handleFinishTest}
          />
        )}

        {view === "result" && activeResult && (
          <ResultView
            result={activeResult}
            onRetry={() => handleStartLevel(activeResult.level)}
            onNextLevel={() => {
              const maxLvl = getPassages(
                activeResult.language,
                activeResult.track
              ).length;
              handleStartLevel(Math.min(maxLvl, activeResult.level + 1));
            }}
            onBackToLevels={() => {
              enterFullscreen();
              setLanguage(activeResult.language);
              setTrack(activeResult.track);
              setView("dashboard");
            }}
            onOpenHistory={() => openHistoryFrom("result")}
          />
        )}

        {view === "history" && (
          <HistoryView
            history={visibleHistory}
            onBack={() => {
              const target = returnView === "typing" ? "dashboard" : returnView;
              if (target === "home") {
                goToHome();
              } else {
                enterFullscreen();
                setView(target);
              }
            }}
            onSelectResult={handleInspectHistoryItem}
            onClearHistory={handleClearHistory}
          />
        )}
      </main>

      {!isFullHeightView && (
        <footer className="border-t-2 border-slate-300/70 dark:border-t dark:border-slate-800/70 bg-white/85 dark:bg-transparent py-3.5 px-4 sm:px-6 lg:px-8 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Left Corner: DailyKholo App */}
            <a
              href="https://play.google.com/store/apps/details?id=com.dailykholo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-85 group"
            >
              <Image
                src="/daily_kholo_icon_512x512.jpeg"
                alt="DailyKholo App"
                width={32}
                height={32}
                className="w-8 h-8 rounded-md object-cover shrink-0"
              />
              <span className="flex flex-col text-left leading-tight">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Download
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-colors">
                  DailyKholo App
                  <span
                    aria-hidden="true"
                    className="text-[11px] leading-none text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-300"
                  >
                    ↗
                  </span>
                </span>
              </span>
            </a>

            {/* Right: Brand & Links */}
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-2">
              <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Raftaar Typing Hub
                </span>
                <span className="text-slate-400 dark:text-slate-600">•</span>
                <a
                  href="https://dhivixa.blogspot.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-indigo-700 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 hover:underline underline-offset-2 transition-colors"
                >
                  Dhivixa Technologies
                </a>
              </div>

              <span
                aria-hidden="true"
                className="hidden sm:inline text-slate-300 dark:text-slate-700"
              >
                |
              </span>

              <div className="inline-flex flex-wrap items-center justify-center gap-2">
                <a
                  href="https://dhivixa.blogspot.com/?m=1#about"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-indigo-200 dark:border-slate-700 bg-indigo-50/70 dark:bg-slate-900/70 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Explore Our App
                  <span aria-hidden="true" className="text-[11px] leading-none">
                    ↗
                  </span>
                </a>
                <a
                  href="https://dhivixa.blogspot.com/?m=1#about"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                >
                  Who We Are
                  <span aria-hidden="true" className="text-[11px] leading-none">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
