"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  BackspaceMode,
  Language,
  PRESET_DURATIONS,
  TestSettings,
  Track,
} from "@/lib/types";
import { getPassages } from "@/data/passages";
import { makeLevelKey, ProgressMap } from "@/lib/storage";
import {
  ArrowLeftIcon,
  ClockIcon,
  MinusIcon,
  PlayIcon,
  PlusIcon,
} from "./Icons";

/**
 * Typing Master-style single-screen Level Selection & Test Settings dashboard.
 * Left pane: scrollable 20-level list (single click selects, double click starts).
 * Right pane: Language toggle, Duration presets + inline Custom (1–60m) stepper,
 * Backspace Mode / Word Highlight switches, and Start Level button.
 */
interface LevelDashboardProps {
  language: Language;
  track: Track;
  settings: TestSettings;
  progress: ProgressMap;
  onBackHome: () => void;
  onChangeLanguage: (lang: Language) => void;
  onChangeTrack: (track: Track) => void;
  onChangeSettings: (settings: TestSettings) => void;
  onStartLevel: (level: number) => void;
}

export function LevelDashboard({
  language,
  track,
  settings,
  progress,
  onBackHome,
  onChangeLanguage,
  onChangeTrack,
  onChangeSettings,
  onStartLevel,
}: LevelDashboardProps) {
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [customMinutesInput, setCustomMinutesInput] = useState(
    String(settings.durationMinutes)
  );

  // Refs for smooth press-and-hold repeat without stale closures
  const customInputRef = useRef<HTMLInputElement | null>(null);
  const settingsRef = useRef(settings);
  const onChangeSettingsRef = useRef(onChangeSettings);
  const holdDelayRef = useRef<number | null>(null);
  const holdIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    settingsRef.current = settings;
    onChangeSettingsRef.current = onChangeSettings;
  }, [settings, onChangeSettings]);

  const stopHold = useCallback(() => {
    if (holdDelayRef.current !== null) {
      window.clearTimeout(holdDelayRef.current);
      holdDelayRef.current = null;
    }
    if (holdIntervalRef.current !== null) {
      window.clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    window.addEventListener("pointerup", stopHold);
    window.addEventListener("pointercancel", stopHold);
    window.addEventListener("blur", stopHold);
    return () => {
      stopHold();
      window.removeEventListener("pointerup", stopHold);
      window.removeEventListener("pointercancel", stopHold);
      window.removeEventListener("blur", stopHold);
    };
  }, [stopHold]);

  const levels = getPassages(language, track);
  const isHindi = language === "hindi";

  const activeLevelObj =
    levels.find((lvl) => lvl.level === selectedLevel) ?? levels[0];

  const handlePresetClick = (minutes: number) => {
    setCustomMinutesInput(String(minutes));
    onChangeSettings({
      ...settings,
      durationMinutes: minutes,
      isCustomDuration: false,
    });
  };

  const handleCustomToggle = () => {
    const parsed = parseInt(customMinutesInput, 10);
    const validMinutes =
      Number.isFinite(parsed) && parsed >= 1 && parsed <= 60 ? parsed : 15;
    setCustomMinutesInput(String(validMinutes));
    onChangeSettings({
      ...settings,
      durationMinutes: validMinutes,
      isCustomDuration: true,
    });
    // Auto-focus input and place caret at end so blinking cursor is immediately visible
    window.requestAnimationFrame(() => {
      const el = customInputRef.current;
      if (!el) return;
      el.focus();
      const len = el.value.length;
      el.setSelectionRange(len, len);
    });
  };

  const handleCustomValueChange = (raw: string) => {
    // Allow digits only (no decimals / dots / minus signs)
    const digitsOnly = raw.replace(/\D/g, "");
    setCustomMinutesInput(digitsOnly);
    if (digitsOnly === "") return;

    const parsed = parseInt(digitsOnly, 10);
    if (Number.isFinite(parsed)) {
      const clamped = Math.max(1, Math.min(60, parsed));
      if (parsed !== clamped) {
        setCustomMinutesInput(String(clamped));
      }
      onChangeSettings({
        ...settings,
        durationMinutes: clamped,
        isCustomDuration: true,
      });
    }
  };

  const handleCustomStep = useCallback((delta: number) => {
    const current = Math.round(settingsRef.current.durationMinutes);
    const next = Math.max(1, Math.min(60, current + delta));
    if (next === current) return false;

    const updated = {
      ...settingsRef.current,
      durationMinutes: next,
      isCustomDuration: true,
    };
    settingsRef.current = updated;
    setCustomMinutesInput(String(next));
    onChangeSettingsRef.current(updated);
    return true;
  }, []);

  const startHold = useCallback(
    (delta: number) => {
      stopHold();
      handleCustomStep(delta);

      let ticks = 0;
      holdDelayRef.current = window.setTimeout(() => {
        const scheduleRepeat = (speedMs: number) => {
          holdIntervalRef.current = window.setInterval(() => {
            const changed = handleCustomStep(delta);
            if (!changed) {
              stopHold();
              return;
            }
            ticks++;
            // Speed up slightly when held for a bit
            if (ticks === 10 && speedMs > 55) {
              if (holdIntervalRef.current !== null) {
                window.clearInterval(holdIntervalRef.current);
              }
              scheduleRepeat(55);
            }
          }, speedMs);
        };
        scheduleRepeat(95);
      }, 360);
    },
    [handleCustomStep, stopHold]
  );

  const handleCustomBlur = () => {
    const parsed = parseInt(customMinutesInput, 10);
    const clamped =
      Number.isFinite(parsed) && parsed >= 1 ? Math.min(60, parsed) : 1;
    setCustomMinutesInput(String(clamped));
    onChangeSettings({
      ...settings,
      durationMinutes: clamped,
      isCustomDuration: true,
    });
  };

  return (
    <div className="flex-1 lg:min-h-0 w-full max-w-6xl mx-auto px-3 sm:px-5 lg:px-6 py-3 [@media(max-height:700px)]:py-2 flex flex-col gap-3 [@media(max-height:700px)]:gap-2 lg:overflow-hidden">
      {/* Compact Top Bar: Home | Unmistakable Language Switch | Beginner / Advance Switch */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-xl border-[1.5px] dark:border border-slate-400/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm dark:shadow-none transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Home</span>
          </button>

          {/* Beginner | Advance Tactile Switch */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Mode
            </span>
            <div
              role="group"
              aria-label="Select difficulty track"
              className="relative inline-grid grid-cols-2 rounded-full bg-slate-200 dark:bg-slate-800 p-1 border-2 border-slate-400/75 dark:border-slate-600 shadow-inner"
            >
              <button
                type="button"
                aria-pressed={track === "beginner"}
                onClick={() => onChangeTrack("beginner")}
                className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-150 cursor-pointer ${
                  track === "beginner"
                    ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-600/35"
                    : "text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    track === "beginner"
                      ? "bg-white"
                      : "bg-slate-400 dark:bg-slate-500"
                  }`}
                />
                Beginner
              </button>
              <button
                type="button"
                aria-pressed={track === "advance"}
                onClick={() => onChangeTrack("advance")}
                className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-150 cursor-pointer ${
                  track === "advance"
                    ? "bg-gradient-to-r from-orange-500 to-rose-600 text-white shadow-md shadow-rose-600/35"
                    : "text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    track === "advance"
                      ? "bg-white"
                      : "bg-slate-400 dark:bg-slate-500"
                  }`}
                />
                Advance
              </button>
            </div>
          </div>
        </div>

        {/* Language Tactile Switch */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Language
          </span>
          <div
            role="group"
            aria-label="Select typing language"
            className="relative inline-grid grid-cols-2 rounded-full bg-slate-200 dark:bg-slate-800 p-1 border-2 border-slate-400/75 dark:border-slate-600 shadow-inner"
          >
            <button
              type="button"
              aria-pressed={language === "english"}
              onClick={() => onChangeLanguage("english")}
              className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-150 cursor-pointer ${
                language === "english"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/35"
                  : "text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  language === "english"
                    ? "bg-white"
                    : "bg-slate-400 dark:bg-slate-500"
                }`}
              />
              English
            </button>
            <button
              type="button"
              aria-pressed={language === "hindi"}
              onClick={() => onChangeLanguage("hindi")}
              className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-150 cursor-pointer font-mangal ${
                language === "hindi"
                  ? "bg-orange-600 text-white shadow-md shadow-orange-600/35"
                  : "text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  language === "hindi"
                    ? "bg-white"
                    : "bg-slate-400 dark:bg-slate-500"
                }`}
              />
              हिंदी
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Typing Master Layout — No Page Scroll on Desktop */}
      <div className="min-h-0 lg:h-[min(453px,100%)] grid grid-cols-1 lg:grid-cols-[1.85fr_1fr] items-stretch gap-3.5 [@media(max-height:700px)]:gap-2.5">
        {/* LEFT: Ultra-Compact Single-Line Levels List (shows ~11 rows on desktop, scroll for rest) */}
        <div className="h-[360px] lg:h-auto min-h-0 max-h-full flex flex-col rounded-2xl border-2 dark:border border-slate-300/95 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.2),0_4px_12px_-4px_rgba(30,41,59,0.08)] dark:shadow-sm overflow-hidden">
          <div className="passage-scroll flex-1 min-h-0 overflow-y-auto">
            <table className="w-full text-xs sm:text-[13px] text-left">
              <thead className="sticky top-0 z-10 bg-indigo-200/95 dark:bg-slate-800 border-b-2 dark:border-b border-indigo-400/80 dark:border-slate-700 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-slate-900 dark:text-slate-400">
                <tr>
                  <th className="py-2 pl-3.5 pr-2 w-12">#</th>
                  <th className="py-2 px-2">Level</th>
                  <th className="py-2 px-3 text-right">Best WPM</th>
                  <th className="py-2 pl-3 pr-4 text-right">Acc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300 dark:divide-slate-800">
                {levels.map((lvl) => {
                  const key = makeLevelKey(language, track, lvl.level);
                  const stats = progress[key];
                  const isSelected = lvl.level === activeLevelObj.level;

                  return (
                    <tr
                      key={key}
                      onClick={() => setSelectedLevel(lvl.level)}
                      onDoubleClick={() => onStartLevel(lvl.level)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-indigo-100/95 dark:bg-indigo-950/60"
                          : "hover:bg-indigo-50/90 dark:hover:bg-slate-800/50"
                      }`}
                    >
                      <td className="py-[5px] pl-3.5 pr-2 tabular-nums">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-md text-[11px] font-extrabold border dark:border-transparent ${
                            isSelected
                              ? "bg-indigo-600 border-indigo-800 text-white"
                              : track === "beginner"
                              ? "bg-indigo-50 border-indigo-200 dark:bg-slate-800 text-indigo-800 dark:text-indigo-300"
                              : "bg-orange-50 border-orange-200 dark:bg-slate-800 text-orange-800 dark:text-orange-300"
                          }`}
                        >
                          {String(lvl.level).padStart(2, "0")}
                        </span>
                      </td>

                      <td
                        className={`py-[5px] px-2 font-bold whitespace-nowrap ${
                          isSelected
                            ? "text-indigo-950 dark:text-indigo-100"
                            : "text-slate-900 dark:text-white"
                        } ${isHindi ? "font-mangal" : ""}`}
                      >
                        {lvl.title}
                      </td>

                      <td className="py-[5px] px-3 text-right tabular-nums font-bold text-slate-900 dark:text-white">
                        {stats ? stats.bestNetWpm.toFixed(1) : "—"}
                      </td>

                      <td className="py-[5px] pl-3 pr-4 text-right tabular-nums text-slate-700 dark:text-slate-300">
                        {stats ? `${stats.bestAccuracy.toFixed(0)}%` : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="shrink-0 px-3.5 py-1.5 border-t border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 text-[11px] font-medium text-slate-600 dark:text-slate-400">
            Click a level to select • Double-click to start immediately
          </div>
        </div>

        {/* RIGHT: Settings & Start Panel (zero scroll, height-aware so Start button never clips) */}
        <div className="min-h-0 max-h-full flex flex-col justify-between gap-4 [@media(max-height:700px)]:gap-2.5 rounded-2xl border-2 dark:border border-slate-300/95 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 [@media(max-height:700px)]:p-3 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.2),0_4px_12px_-4px_rgba(30,41,59,0.08)] dark:shadow-sm overflow-hidden">
          <div className="space-y-4 [@media(max-height:700px)]:space-y-2.5">
            {/* Test Duration */}
            <div className="space-y-2.5 [@media(max-height:700px)]:space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <ClockIcon className="w-3.5 h-3.5 text-indigo-600 dark:text-slate-400" />
                <span>Test Duration (Minutes)</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {PRESET_DURATIONS.map((min) => {
                  const active =
                    !settings.isCustomDuration &&
                    settings.durationMinutes === min;
                  return (
                    <button
                      key={min}
                      type="button"
                      onClick={() => handlePresetClick(min)}
                      className={`py-2 rounded-xl text-xs font-extrabold border-[1.5px] dark:border transition-all cursor-pointer tabular-nums ${
                        active
                          ? "bg-indigo-600 border-indigo-800 dark:border-indigo-500 text-white shadow-md shadow-indigo-500/30"
                          : "bg-slate-100 dark:bg-slate-800/70 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:border-indigo-500"
                      }`}
                    >
                      {min}m
                    </button>
                  );
                })}
                {!settings.isCustomDuration ? (
                  <button
                    type="button"
                    onClick={handleCustomToggle}
                    className="col-span-2 py-2 rounded-xl text-xs font-extrabold border-[1.5px] dark:border transition-all cursor-pointer bg-slate-100 dark:bg-slate-800/70 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:border-indigo-500"
                  >
                    Custom +
                  </button>
                ) : (
                  <div className="col-span-2 flex items-center justify-between gap-1 rounded-xl border-[1.5px] dark:border border-indigo-700 dark:border-indigo-500 bg-indigo-600 p-0.5 shadow-md shadow-indigo-500/30">
                    <button
                      type="button"
                      onPointerDown={(e) => {
                        if (e.pointerType === "mouse" && e.button !== 0) return;
                        e.preventDefault();
                        startHold(-1);
                      }}
                      onPointerUp={stopHold}
                      onPointerLeave={stopHold}
                      onPointerCancel={stopHold}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleCustomStep(-1);
                        }
                      }}
                      onContextMenu={(e) => e.preventDefault()}
                      aria-label="Decrease minutes"
                      disabled={settings.durationMinutes <= 1}
                      className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/95 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-100 hover:bg-white dark:hover:bg-indigo-900 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm active:scale-95 transition-all cursor-pointer shrink-0 select-none touch-none"
                    >
                      <MinusIcon className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center justify-center gap-0.5 min-w-0 flex-1">
                      <input
                        ref={customInputRef}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={customMinutesInput}
                        onChange={(e) => handleCustomValueChange(e.target.value)}
                        onBlur={handleCustomBlur}
                        className="w-9 text-center bg-transparent border-b border-indigo-200/75 focus:border-white text-xs font-extrabold text-white caret-white focus:outline-none tabular-nums"
                        aria-label="Custom test duration in whole minutes (1 to 60)"
                      />
                      <span className="text-[11px] font-bold text-indigo-100 select-none">
                        m
                      </span>
                    </div>

                    <button
                      type="button"
                      onPointerDown={(e) => {
                        if (e.pointerType === "mouse" && e.button !== 0) return;
                        e.preventDefault();
                        startHold(1);
                      }}
                      onPointerUp={stopHold}
                      onPointerLeave={stopHold}
                      onPointerCancel={stopHold}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleCustomStep(1);
                        }
                      }}
                      onContextMenu={(e) => e.preventDefault()}
                      aria-label="Increase minutes"
                      disabled={settings.durationMinutes >= 60}
                      className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/95 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-100 hover:bg-white dark:hover:bg-indigo-900 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm active:scale-95 transition-all cursor-pointer shrink-0 select-none touch-none"
                    >
                      <PlusIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Backspace Mode Inline Compact Switch */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3.5 [@media(max-height:700px)]:pt-2 border-t border-slate-200 dark:border-slate-800">
              <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-600 dark:text-slate-400 whitespace-nowrap">
                Backspace Mode
              </span>
              <div
                role="group"
                aria-label="Select backspace mode"
                className="shrink-0 inline-flex items-center rounded-full bg-slate-200 dark:bg-slate-800 p-0.5 border-2 border-slate-400/75 dark:border-slate-600 shadow-inner"
              >
                {(
                  [
                    { value: "disabled", label: "Disabled" },
                    { value: "current-word", label: "Current Word" },
                  ] as { value: BackspaceMode; label: string }[]
                ).map((option) => {
                  const isActive = settings.backspaceMode === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        onChangeSettings({
                          ...settings,
                          backspaceMode: option.value,
                        })
                      }
                      className={`inline-flex items-center justify-center gap-1 py-1 px-2 rounded-full text-[11px] font-extrabold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? option.value === "disabled"
                            ? "bg-rose-600 text-white shadow-sm shadow-rose-600/35"
                            : "bg-emerald-600 text-white shadow-sm shadow-emerald-600/35"
                          : "text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive
                            ? "bg-white"
                            : "bg-slate-400 dark:bg-slate-500"
                        }`}
                      />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Word Highlight Inline Compact Switch */}
            <div className="flex items-center justify-between gap-2 pt-3 [@media(max-height:700px)]:pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400 whitespace-nowrap">
                Word Highlight
              </span>
              <div
                role="group"
                aria-label="Toggle word highlight"
                className="shrink-0 inline-flex items-center rounded-full bg-slate-200 dark:bg-slate-800 p-0.5 border-2 border-slate-400/75 dark:border-slate-600 shadow-inner"
              >
                {[
                  { value: true, label: "ON" },
                  { value: false, label: "OFF" },
                ].map((option) => {
                  const isActive = settings.wordHighlight === option.value;
                  return (
                    <button
                      key={String(option.value)}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        onChangeSettings({
                          ...settings,
                          wordHighlight: option.value,
                        })
                      }
                      className={`inline-flex items-center justify-center gap-1 py-1 px-3 rounded-full text-[11px] font-extrabold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? option.value
                            ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/35"
                            : "bg-slate-600 text-white shadow-sm shadow-slate-600/35"
                          : "text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/60"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive
                            ? "bg-white"
                            : "bg-slate-400 dark:bg-slate-500"
                        }`}
                      />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Prominent Typing Master Start Button */}
          <button
            type="button"
            onClick={() => onStartLevel(activeLevelObj.level)}
            className="mb-6 [@media(max-height:700px)]:mb-1 w-full inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] dark:border-0 border-indigo-800 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 py-3.5 [@media(max-height:700px)]:py-2.5 px-4 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-indigo-500/35 transition-all cursor-pointer active:scale-[0.99]"
          >
            <PlayIcon className="w-4 h-4" />
            <span>
              Start Level {String(activeLevelObj.level).padStart(2, "0")}
            </span>
          </button>
        </div>
      </div>

      {/* Accuracy Tip Footer */}
      <footer className="shrink-0 mt-auto rounded-2xl border-[1.5px] dark:border border-indigo-300/90 dark:border-slate-800 bg-white/90 dark:bg-slate-900/75 px-4 py-2.5 text-center shadow-sm dark:shadow-none">
        <p className="text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-300">
          <span className="inline-block mr-2 rounded-md bg-indigo-100 dark:bg-indigo-950/70 border border-indigo-300/80 dark:border-indigo-800/70 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 align-middle">
            Tip
          </span>
          It’s better to type fewer words correctly than many words with
          mistakes.
        </p>
      </footer>
    </div>
  );
}
