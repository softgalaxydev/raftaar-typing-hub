"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  PassageLevel,
  QUALIFY_WPM,
  TestSettings,
  TypingResult,
} from "@/lib/types";
import {
  computeTypingResult,
  countLiveErrors,
  expandRefWords,
  extractCompletedWordTokens,
  formatTimer,
  getExpectedEnterAfterIndices,
  normalizeUnicode,
  splitCompletedTypedWords,
  splitPassageWords,
} from "@/lib/typingMetrics";
import {
  CheckCircleIcon,
  ClockIcon,
  KeyboardIcon,
  LogOutIcon,
  MoonIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  SunIcon,
} from "./Icons";

/**
 * Live Typing Arena — unified header with timer, words, live errors, rolling WPM,
 * pause/resume, restart, submit, quit, and theme controls.
 *
 * Key rules handled here:
 * - Native <textarea> for full Windows Hindi IME (Mangal Inscript / Remington Gail) support
 * - Dynamic buffer expansion so passages loop endlessly for any test duration (1m–60m)
 * - Strict Enter rule on multi-paragraph levels (`loopWithNewline: true`); blocked everywhere else
 * - Dynamic textarea bottom cushion so line 1 never clips into the top edge
 */
interface TypingArenaProps {
  passage: PassageLevel;
  settings: TestSettings;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onEnsureFullscreen: () => void;
  onExit: () => void;
  onToggleWordHighlight: () => void;
  onFinish: (result: TypingResult) => void;
}

const LIVE_WPM_WINDOW_MS = 30_000; // rolling 30s window for current live pace

export function TypingArena({
  passage,
  settings,
  theme,
  onToggleTheme,
  onEnsureFullscreen,
  onExit,
  onToggleWordHighlight,
  onFinish,
}: TypingArenaProps) {
  const totalDurationSeconds = Math.max(
    30,
    Math.round(settings.durationMinutes * 60)
  );
  const isHindi = passage.language === "hindi";
  const qualifyTarget = QUALIFY_WPM[passage.language];

  const baseRefWords = useMemo(
    () => splitPassageWords(passage.text),
    [passage.text]
  );

  // Split passage into per-line blocks when loopWithNewline is true and passage has "\n"
  const baseBlockSizes = useMemo(() => {
    if (!passage.loopWithNewline) return [baseRefWords.length];
    const rawLines = passage.text
      .split(/\r?\n/)
      .map((line) => splitPassageWords(line).length)
      .filter((len) => len > 0);
    return rawLines.length > 0 ? rawLines : [baseRefWords.length];
  }, [passage.loopWithNewline, passage.text, baseRefWords.length]);

  const usesEnterLoop = Boolean(
    passage.loopWithNewline && baseRefWords.length > 0
  );

  // Helper: given completed word count, compute how many blocks are completed,
  // whether user is sitting exactly at a block boundary, and whether on the last word of a block.
  const getBlockProgress = useCallback(
    (wordCount: number) => {
      if (!usesEnterLoop || baseBlockSizes.length === 0) {
        return {
          completedBlocks: 0,
          isAtBlockEnd: false,
          isOnLastWordOfBlock: false,
        };
      }
      const totalCycleWords = baseRefWords.length;
      const fullCycles = Math.floor(wordCount / totalCycleWords);
      const rem = wordCount % totalCycleWords;

      let acc = 0;
      let blocksInCycle = 0;
      let isAtBlockEnd = false;
      let isOnLastWordOfBlock = false;

      if (rem === 0 && wordCount > 0) {
        isAtBlockEnd = true;
      }

      for (let i = 0; i < baseBlockSizes.length; i++) {
        const size = baseBlockSizes[i];
        if (rem >= acc + size) {
          blocksInCycle++;
          acc += size;
          if (rem === acc) {
            isAtBlockEnd = true;
          }
        } else {
          // Currently inside block i; check if on the last word of block i
          if (rem === acc + size - 1) {
            isOnLastWordOfBlock = true;
          }
          break;
        }
      }

      return {
        completedBlocks: fullCycles * baseBlockSizes.length + blocksInCycle,
        isAtBlockEnd,
        isOnLastWordOfBlock,
      };
    },
    [usesEnterLoop, baseBlockSizes, baseRefWords.length]
  );

  const [typedText, setTypedText] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [liveWpm, setLiveWpm] = useState(0);
  const [backspaceCount, setBackspaceCount] = useState(0);
  const [blockedNotice, setBlockedNotice] = useState<string | null>(null);
  const [confirmQuit, setConfirmQuit] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const passageContainerRef = useRef<HTMLDivElement | null>(null);
  const activeWordRef = useRef<HTMLSpanElement | null>(null);
  const isComposingRef = useRef(false);
  const hasSubmittedRef = useRef(false);
  const isPausedRef = useRef(false);

  // Wall-clock active time tracking (excludes paused duration accurately)
  const startTimeMsRef = useRef<number | null>(null);
  const pausedAtMsRef = useRef<number | null>(null);
  const pausedTotalMsRef = useRef(0);

  // Active-elapsed timestamp (ms) for each completed word — drives real-time rolling WPM
  const wordTimestampsRef = useRef<number[]>([]);
  const typedTextRef = useRef("");
  const backspaceCountRef = useRef(0);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    typedTextRef.current = typedText;
  }, [typedText]);

  useEffect(() => {
    backspaceCountRef.current = backspaceCount;
  }, [backspaceCount]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const getActiveElapsedMs = useCallback(() => {
    if (!startTimeMsRef.current) return 0;
    const referenceNow =
      isPausedRef.current && pausedAtMsRef.current
        ? pausedAtMsRef.current
        : Date.now();
    return Math.max(0, referenceNow - startTimeMsRef.current - pausedTotalMsRef.current);
  }, []);

  /**
   * Computes present-time typing speed (whole words per minute) — how many
   * words the user would type in 1 minute at their current pace.
   */
  const computeCurrentWpm = useCallback((activeMs: number) => {
    const timestamps = wordTimestampsRef.current;
    if (activeMs < 1500 || timestamps.length === 0) return 0;

    if (activeMs <= LIVE_WPM_WINDOW_MS) {
      // Smooth early ramp-up (minimum 4s denominator avoids absurd spikes on first word)
      const effectiveMin = Math.max(activeMs, 4000) / 60_000;
      return Math.round(timestamps.length / effectiveMin);
    }

    const windowStart = activeMs - LIVE_WPM_WINDOW_MS;
    let recentCount = 0;
    for (let i = timestamps.length - 1; i >= 0; i--) {
      if (timestamps[i] >= windowStart) {
        recentCount++;
      } else {
        break;
      }
    }
    return Math.round(recentCount / (LIVE_WPM_WINDOW_MS / 60_000));
  }, []);

  // Autofocus textarea on mount
  useEffect(() => {
    textareaRef.current?.focus();
    return () => {
      if (noticeTimerRef.current) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const flashNotice = useCallback((msg: string) => {
    setBlockedNotice(msg);
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setBlockedNotice(null);
    }, 1500);
  }, []);

  const finalizeTest = useCallback(
    (finalRawText?: string, overrideElapsedSec?: number) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;

      const activeSec = Math.max(1, Math.round(getActiveElapsedMs() / 1000));
      const computedElapsed =
        overrideElapsedSec ?? Math.min(totalDurationSeconds, activeSec);

      const result = computeTypingResult({
        language: passage.language,
        track: passage.track,
        level: passage.level,
        levelTitle: passage.title,
        passageText: passage.text,
        rawTypedText: finalRawText ?? typedTextRef.current,
        durationMinutes: settings.durationMinutes,
        elapsedSeconds: computedElapsed,
        backspaceMode: settings.backspaceMode,
        wordHighlight: settings.wordHighlight,
        backspaceCount: backspaceCountRef.current,
        loopWithNewline: passage.loopWithNewline,
      });

      onFinish(result);
    },
    [getActiveElapsedMs, onFinish, passage, settings, totalDurationSeconds]
  );

  // Accurate active timer + live WPM updater (pauses cleanly when isPaused is true)
  useEffect(() => {
    if (!hasStarted || isPaused) return;

    const intervalId = window.setInterval(() => {
      if (hasSubmittedRef.current || !startTimeMsRef.current || isPausedRef.current) {
        return;
      }
      const activeMs = getActiveElapsedMs();
      const elapsedSec = Math.floor(activeMs / 1000);

      if (elapsedSec >= totalDurationSeconds) {
        setElapsedSeconds(totalDurationSeconds);
        setLiveWpm(computeCurrentWpm(activeMs));
        window.clearInterval(intervalId);
        finalizeTest(typedTextRef.current, totalDurationSeconds);
      } else {
        setElapsedSeconds(elapsedSec);
        setLiveWpm(computeCurrentWpm(activeMs));
      }
    }, 250);

    return () => window.clearInterval(intervalId);
  }, [hasStarted, isPaused, totalDurationSeconds, getActiveElapsedMs, computeCurrentWpm, finalizeTest]);

  const { completedWords, currentWordStartIndex } = useMemo(
    () => splitCompletedTypedWords(typedText),
    [typedText]
  );

  const completedTokens = useMemo(
    () => extractCompletedWordTokens(typedText),
    [typedText]
  );

  // Auto-loop passage seamlessly so the box ALWAYS looks generously full
  // even for 1-character symbol drills (Level 11) on large fullscreen monitors.
  const refWords = useMemo(() => {
    const totalBaseChars = baseRefWords.reduce((sum, w) => sum + w.length + 1, 0);
    const avgCharsPerWord =
      baseRefWords.length > 0 ? Math.max(2, totalBaseChars / baseRefWords.length) : 6;
    const wordsForFullScreen = Math.min(1200, Math.ceil(2200 / avgCharsPerWord));
    const bufferAhead = Math.max(baseRefWords.length, 360, wordsForFullScreen);
    return expandRefWords(baseRefWords, completedWords.length + bufferAhead);
  }, [baseRefWords, completedWords.length]);

  const expectedEnterIndices = useMemo(
    () =>
      usesEnterLoop
        ? getExpectedEnterAfterIndices(passage.text, refWords.length)
        : new Set<number>(),
    [usesEnterLoop, passage.text, refWords.length]
  );

  const liveErrors = useMemo(
    () =>
      countLiveErrors(baseRefWords, completedWords, passage.language, {
        passageText: passage.text,
        loopWithNewline: passage.loopWithNewline,
        typedTokens: completedTokens,
      }),
    [baseRefWords, completedWords, passage.language, passage.text, passage.loopWithNewline, completedTokens]
  );

  const activeWordIndex = Math.min(completedWords.length, refWords.length - 1);

  const newlineCount = useMemo(
    () => (typedText.match(/\n/g) ?? []).length,
    [typedText]
  );

  const { completedBlocks, isAtBlockEnd } = useMemo(
    () => getBlockProgress(completedWords.length),
    [getBlockProgress, completedWords.length]
  );

  const needsEnterForNextBlock =
    usesEnterLoop &&
    completedWords.length > 0 &&
    isAtBlockEnd &&
    newlineCount < completedBlocks;

  // Group looped words into visual paragraph/sentence blocks when repeat starts on a new line
  const passageBlocks = useMemo(() => {
    if (!usesEnterLoop) return [{ words: refWords, offset: 0 }];
    const blocks: { words: string[]; offset: number }[] = [];
    let cursor = 0;
    let sizeIdx = 0;
    while (cursor < refWords.length) {
      const size = baseBlockSizes[sizeIdx % baseBlockSizes.length];
      blocks.push({ words: refWords.slice(cursor, cursor + size), offset: cursor });
      cursor += size;
      sizeIdx++;
    }
    return blocks;
  }, [usesEnterLoop, refWords, baseBlockSizes]);

  const remainingSeconds = Math.max(0, totalDurationSeconds - elapsedSeconds);
  const progressPercent = Math.min(
    100,
    totalDurationSeconds > 0 ? (elapsedSeconds / totalDurationSeconds) * 100 : 0
  );

  // Auto-scroll ALWAYS ON: keep active word comfortably visible inside the passage box
  useEffect(() => {
    const container = passageContainerRef.current;
    const wordEl = activeWordRef.current;
    if (!container || !wordEl) return;

    const containerRect = container.getBoundingClientRect();
    const wordRect = wordEl.getBoundingClientRect();
    const relativeTop = wordRect.top - containerRect.top + container.scrollTop;
    const desiredScrollTop = Math.max(
      0,
      relativeTop - container.clientHeight * 0.35
    );

    if (Math.abs(container.scrollTop - desiredScrollTop) > 10) {
      container.scrollTo({
        top: desiredScrollTop,
        behavior: "smooth",
      });
    }
  }, [activeWordIndex, settings.wordHighlight]);

  // Keep comfortable empty breathing space beneath the active typing line
  // WITHOUT ever pushing line 1 into the top edge on shorter (non-fullscreen) windows.
  useEffect(() => {
    const syncTextareaScroll = () => {
      const el = textareaRef.current;
      if (!el || isComposingRef.current) return;

      const clientH = el.clientHeight;
      if (clientH <= 0) return;

      // Safe cushion = ~32% of actual box height (between 28px and 96px)
      const cushionPx = Math.max(28, Math.min(96, Math.round(clientH * 0.32)));
      const basePadPx = 16;

      // Measure actual text height without dynamic cushion
      const prevPad = el.style.paddingBottom;
      if (prevPad !== `${basePadPx}px`) {
        el.style.paddingBottom = `${basePadPx}px`;
      }
      const rawContentHeight = el.scrollHeight - basePadPx;

      if (rawContentHeight <= clientH - cushionPx) {
        // Text still fits comfortably above the cushion — NEVER push line 1 off top!
        if (el.scrollTop !== 0) {
          el.scrollTop = 0;
        }
      } else {
        // Content reached the lower cushion zone — add cushion and follow active line
        const targetPad = `${cushionPx}px`;
        if (el.style.paddingBottom !== targetPad) {
          el.style.paddingBottom = targetPad;
        }
        el.scrollTop = el.scrollHeight;
      }
    };

    const rafId = window.requestAnimationFrame(syncTextareaScroll);
    const el = textareaRef.current;
    if (!el || typeof ResizeObserver === "undefined") {
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new ResizeObserver(() => {
      window.requestAnimationFrame(syncTextareaScroll);
    });
    observer.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [typedText]);

  const ensureStarted = useCallback(() => {
    if (!hasStarted && !hasSubmittedRef.current) {
      startTimeMsRef.current = Date.now();
      pausedAtMsRef.current = null;
      pausedTotalMsRef.current = 0;
      setHasStarted(true);
    }
  }, [hasStarted]);

  const togglePause = useCallback(() => {
    if (!hasStarted || hasSubmittedRef.current) return;

    if (!isPausedRef.current) {
      pausedAtMsRef.current = Date.now();
      isPausedRef.current = true;
      setIsPaused(true);
      setConfirmQuit(false);
    } else {
      if (pausedAtMsRef.current) {
        pausedTotalMsRef.current += Date.now() - pausedAtMsRef.current;
        pausedAtMsRef.current = null;
      }
      isPausedRef.current = false;
      setIsPaused(false);
      window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 20);
    }
  }, [hasStarted]);

  const clampSelectionToCurrentWord = useCallback(() => {
    const el = textareaRef.current;
    if (!el || isComposingRef.current || isPausedRef.current) return;
    if (settings.backspaceMode !== "current-word") return;

    const boundary = splitCompletedTypedWords(el.value).currentWordStartIndex;
    if (el.selectionStart < boundary) {
      const nextEnd = Math.max(boundary, el.selectionEnd);
      el.setSelectionRange(boundary, nextEnd);
    }
  }, [settings.backspaceMode]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (isComposingRef.current || isPausedRef.current) return;

    // Prevent undo/redo/cut shortcuts that bypass backspace mode
    if (
      (e.ctrlKey || e.metaKey) &&
      ["z", "y", "x"].includes(e.key.toLowerCase())
    ) {
      e.preventDefault();
      flashNotice("Shortcut disabled");
      return;
    }

    const el = e.currentTarget;
    const { completedWords: liveDone, currentWordStartIndex: boundary } =
      splitCompletedTypedWords(el.value);

    // Handle Enter-to-repeat / per-sentence Enter rule on levels with loopWithNewline enabled
    if (usesEnterLoop) {
      const doneNewlines = (el.value.match(/\n/g) ?? []).length;
      const prog = getBlockProgress(liveDone.length);
      const waitingForEnter =
        liveDone.length > 0 &&
        prog.isAtBlockEnd &&
        doneNewlines < prog.completedBlocks;

      if (waitingForEnter) {
        if (e.key === "Enter") {
          // Allow Enter to move cleanly onto the next sentence/repeat line
          return;
        }
        const isPrintableOrSpace =
          (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) ||
          e.key === " ";
        if (isPrintableOrSpace) {
          e.preventDefault();
          flashNotice("Press Enter ↵ for next line");
          return;
        }
      } else if (e.key === " ") {
        // Typing Master rule: pressing Space on a line-ending word that expects Enter marks it WRONG
        if (prog.isOnLastWordOfBlock && el.value.slice(boundary).trim().length > 0) {
          flashNotice("Wrong! Press Enter ↵ at line end");
        }
      } else if (e.key === "Enter") {
        // Allow Enter right after finishing the last word of a sentence/block, block mid-line Enters
        if (!prog.isOnLastWordOfBlock) {
          e.preventDefault();
          flashNotice("Type to end of line, then Enter ↵");
          return;
        }
      }
    } else if (e.key === "Enter") {
      // Block Enter completely on continuous levels (no line breaks expected)
      e.preventDefault();
      flashNotice("Use Space (Enter not needed)");
      return;
    }

    if (settings.backspaceMode === "disabled") {
      if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        flashNotice("Backspace Disabled");
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "Home") {
        e.preventDefault();
        return;
      }
    } else {
      if (e.key === "Backspace") {
        const atBoundary =
          el.selectionStart <= boundary && el.selectionEnd <= boundary;
        if (atBoundary) {
          e.preventDefault();
          flashNotice("Previous word locked");
          return;
        }
        if (el.selectionStart > boundary || el.selectionEnd > boundary) {
          setBackspaceCount((prev) => prev + 1);
        }
      } else if (e.key === "ArrowLeft" && el.selectionStart <= boundary) {
        e.preventDefault();
        flashNotice("Previous word locked");
        return;
      } else if (e.key === "Home" || e.key === "ArrowUp") {
        e.preventDefault();
        el.setSelectionRange(boundary, boundary);
        return;
      }
    }
  };

  const applyValueSafely = useCallback(
    (incomingRaw: string) => {
      if (isPausedRef.current) return;

      const prev = typedTextRef.current;
      let incoming = normalizeUnicode(incomingRaw);

      // Mobile/IME safety: strip accidental newlines on continuous levels
      if (!usesEnterLoop && /[\r\n]/.test(incoming)) {
        incoming = incoming.replace(/[\r\n]+/g, "");
        flashNotice("Use Space (Enter not needed)");
      }

      if (incoming.length > 0 && !startTimeMsRef.current) {
        ensureStarted();
      }

      let nextValue = incoming;

      if (settings.backspaceMode === "disabled") {
        if (incoming.length < prev.length || !incoming.startsWith(prev)) {
          flashNotice("Backspace Disabled");
          return;
        }
      } else {
        const committedPrefix = prev.slice(
          0,
          splitCompletedTypedWords(prev).currentWordStartIndex
        );
        if (
          committedPrefix.length > 0 &&
          !incoming.startsWith(committedPrefix)
        ) {
          flashNotice("Current word only");
          nextValue = committedPrefix + incoming.slice(committedPrefix.length);
          if (!nextValue.startsWith(committedPrefix)) {
            return;
          }
        }
      }

      // Record exact active timestamp whenever new word(s) are completed with space
      const prevCount = splitCompletedTypedWords(prev).completedWords.length;
      const nextCompleted = splitCompletedTypedWords(nextValue).completedWords;
      if (nextCompleted.length > prevCount) {
        const activeNow = getActiveElapsedMs();
        for (let i = prevCount; i < nextCompleted.length; i++) {
          wordTimestampsRef.current.push(activeNow);
        }
        setLiveWpm(computeCurrentWpm(activeNow));
      }

      typedTextRef.current = nextValue;
      setTypedText(nextValue);
    },
    [
      computeCurrentWpm,
      ensureStarted,
      flashNotice,
      getActiveElapsedMs,
      settings.backspaceMode,
      usesEnterLoop,
    ]
  );

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (isPausedRef.current) return;
    const val = e.target.value;
    if (isComposingRef.current) {
      if (!startTimeMsRef.current && val.length > 0) {
        ensureStarted();
      }
      setTypedText(val);
      return;
    }
    applyValueSafely(val);
  };

  const handleCompositionStart = () => {
    isComposingRef.current = true;
  };

  const handleCompositionEnd = (
    e: React.CompositionEvent<HTMLTextAreaElement>
  ) => {
    isComposingRef.current = false;
    applyValueSafely(e.currentTarget.value);
  };

  const handleRestart = () => {
    hasSubmittedRef.current = false;
    startTimeMsRef.current = null;
    pausedAtMsRef.current = null;
    pausedTotalMsRef.current = 0;
    isPausedRef.current = false;
    isComposingRef.current = false;
    wordTimestampsRef.current = [];
    typedTextRef.current = "";
    backspaceCountRef.current = 0;

    setTypedText("");
    setHasStarted(false);
    setIsPaused(false);
    setElapsedSeconds(0);
    setLiveWpm(0);
    setBackspaceCount(0);
    setBlockedNotice(null);
    setConfirmQuit(false);

    if (passageContainerRef.current) {
      passageContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.setTimeout(() => textareaRef.current?.focus(), 20);
  };

  const handleQuitClick = () => {
    if (!hasStarted) {
      onExit();
      return;
    }
    setConfirmQuit(true);
  };

  const isLowTime = hasStarted && !isPaused && remainingSeconds <= 15;

  return (
    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
      {/* SINGLE UNIFIED HEADER: Brand/Level | Live Stats | Pause / Submit / Quit / Theme */}
      <header className="shrink-0 z-30 border-b-2 border-indigo-200 dark:border-b dark:border-slate-800 bg-white dark:bg-slate-950/95 shadow-[0_4px_16px_rgba(30,41,59,0.1)] dark:shadow-none backdrop-blur-md">
        <div className="w-full max-w-6xl mx-auto px-3 sm:px-5 lg:px-6 min-h-14 py-1.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2">
          {/* Left: Compact Brand Icon + Level Info */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 border border-indigo-700/40 dark:border-transparent text-white flex items-center justify-center shadow-md shadow-indigo-500/30 shrink-0">
              <KeyboardIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-1.5">
                <h1
                  className={`text-sm font-extrabold text-slate-900 dark:text-white truncate ${
                    isHindi ? "font-mangal" : ""
                  }`}
                >
                  {passage.title}
                </h1>
                <span className="hidden xl:inline-flex rounded-md bg-indigo-100 border border-indigo-400/70 dark:border-indigo-800/60 dark:bg-indigo-950/70 px-1.5 py-0.5 text-[10px] font-bold uppercase text-indigo-800 dark:text-indigo-300">
                  Target {qualifyTarget}
                </span>
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-bold text-slate-800 dark:text-slate-300">
                  Raftaar
                </span>
                <span>•</span>
                <span className="capitalize">{passage.language}</span>
                <span>•</span>
                <span>
                  Bksp:{" "}
                  {settings.backspaceMode === "disabled" ? "Off" : "Word"}
                </span>
                <span>•</span>
                <button
                  type="button"
                  onClick={onToggleWordHighlight}
                  className="font-bold text-indigo-700 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  HL: {settings.wordHighlight ? "ON" : "OFF"}
                </button>
              </div>
            </div>
          </div>

          {/* Center: Clean Live Stats (Timer | Words | Errors | WPM | Backspace) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div
              className={`flex items-center gap-1.5 rounded-xl border-[1.5px] dark:border px-2.5 py-1 shadow-sm dark:shadow-none transition-colors ${
                isLowTime
                  ? "bg-rose-100 dark:bg-rose-950/60 border-rose-500 dark:border-rose-800"
                  : isPaused
                  ? "bg-amber-100 dark:bg-amber-950/50 border-amber-500 dark:border-amber-800"
                  : "bg-slate-100 dark:bg-slate-900 border-slate-400/75 dark:border-slate-800"
              }`}
            >
              <ClockIcon
                className={`w-3.5 h-3.5 shrink-0 ${
                  isLowTime
                    ? "text-rose-600 dark:text-rose-500"
                    : isPaused
                    ? "text-amber-600 dark:text-amber-500"
                    : "text-indigo-600 dark:text-indigo-400"
                }`}
              />
              <span
                className={`text-sm sm:text-base font-mono font-extrabold tabular-nums ${
                  isLowTime
                    ? "text-rose-700 dark:text-rose-400 animate-soft-pulse"
                    : isPaused
                    ? "text-amber-800 dark:text-amber-300"
                    : "text-slate-900 dark:text-white"
                }`}
              >
                {formatTimer(remainingSeconds)}
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 rounded-xl bg-sky-50 dark:bg-slate-900 border-[1.5px] dark:border border-sky-400/80 dark:border-slate-800 px-2.5 py-1 shadow-sm dark:shadow-none">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-slate-400">
                Words
              </span>
              <span className="text-sm sm:text-base font-mono font-extrabold text-slate-900 dark:text-white tabular-nums">
                {completedWords.length}
              </span>
            </div>

            <div
              className={`flex items-baseline gap-1.5 rounded-xl border-[1.5px] dark:border px-2.5 py-1 shadow-sm dark:shadow-none transition-colors ${
                liveErrors > 0
                  ? "bg-rose-100 dark:bg-rose-950/60 border-rose-500 dark:border-rose-800/80"
                  : "bg-slate-100 dark:bg-slate-900 border-slate-400/75 dark:border-slate-800"
              }`}
            >
              <span
                className={`text-[10px] font-bold uppercase tracking-wider ${
                  liveErrors > 0
                    ? "text-rose-700 dark:text-rose-300"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                Errors
              </span>
              <span
                className={`text-sm sm:text-base font-mono font-extrabold tabular-nums ${
                  liveErrors > 0
                    ? "text-rose-800 dark:text-rose-200"
                    : "text-slate-900 dark:text-white"
                }`}
              >
                {liveErrors}
              </span>
            </div>

            <div className="flex items-baseline gap-1.5 rounded-xl bg-indigo-100/85 dark:bg-indigo-950/60 border-[1.5px] dark:border border-indigo-500/80 dark:border-indigo-800/80 px-2.5 py-1 shadow-sm dark:shadow-none">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                WPM
              </span>
              <span className="text-sm sm:text-base font-mono font-extrabold text-indigo-900 dark:text-indigo-200 tabular-nums min-w-[2ch] text-right">
                {liveWpm}
              </span>
            </div>

            <div className="hidden sm:flex items-baseline gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border-[1.5px] dark:border border-slate-400/75 dark:border-slate-800 px-2.5 py-1 shadow-sm dark:shadow-none">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Bksp
              </span>
              <span className="text-sm sm:text-base font-mono font-extrabold text-slate-900 dark:text-white tabular-nums">
                {backspaceCount}
              </span>
            </div>
          </div>

          {/* Right: Small Clean Action Buttons — Restart | Pause | Submit | Quit | Theme */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleRestart}
              title="Restart test"
              aria-label="Restart test"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border-[1.5px] dark:border border-slate-400/85 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 shadow-sm dark:shadow-none transition-colors cursor-pointer"
            >
              <RotateCcwIcon className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={togglePause}
              disabled={!hasStarted}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 h-8 text-xs font-bold border-[1.5px] dark:border shadow-sm dark:shadow-none transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                isPaused
                  ? "bg-amber-500 border-amber-600 dark:border-amber-500 text-white hover:bg-amber-600"
                  : "bg-amber-100 dark:bg-amber-950/50 border-amber-500 dark:border-amber-800 text-amber-900 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/60"
              }`}
            >
              {isPaused ? (
                <>
                  <PlayIcon className="w-3 h-3" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <PauseIcon className="w-3 h-3" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onEnsureFullscreen();
                finalizeTest();
              }}
              disabled={!hasStarted}
              className="inline-flex items-center gap-1 rounded-lg border-[1.5px] dark:border border-emerald-700 dark:border-transparent bg-emerald-600 hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed px-2.5 h-8 text-xs font-bold text-white shadow-sm dark:shadow-none transition-colors cursor-pointer"
            >
              <CheckCircleIcon className="w-3.5 h-3.5" />
              <span>Submit</span>
            </button>

            {!confirmQuit ? (
              <button
                type="button"
                onClick={handleQuitClick}
                className="inline-flex items-center gap-1 rounded-lg border-[1.5px] dark:border border-rose-500 dark:border-rose-800/80 bg-rose-100 dark:bg-rose-950/50 hover:bg-rose-200 dark:hover:bg-rose-900/60 px-2.5 h-8 text-xs font-bold text-rose-800 dark:text-rose-300 shadow-sm dark:shadow-none transition-colors cursor-pointer"
              >
                <LogOutIcon className="w-3 h-3" />
                <span>Quit</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-1 rounded-lg border-[1.5px] dark:border border-rose-500 dark:border-rose-700 bg-rose-100 dark:bg-rose-950/80 px-2 h-8">
                <span className="text-[11px] font-bold text-rose-900 dark:text-rose-200">
                  Quit?
                </span>
                <button
                  type="button"
                  onClick={onExit}
                  className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmQuit(false)}
                  className="px-1.5 py-0.5 rounded bg-white border border-slate-300 dark:border-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[10px] font-semibold cursor-pointer"
                >
                  No
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border-[1.5px] dark:border border-indigo-400/80 dark:border-slate-700 bg-indigo-50 dark:bg-slate-900 text-indigo-700 dark:text-slate-300 hover:bg-indigo-100 dark:hover:bg-slate-800 shadow-sm dark:shadow-none transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <SunIcon className="w-3.5 h-3.5" />
              ) : (
                <MoonIcon className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Slim Progress Strip embedded at bottom edge of header */}
        <div className="h-1 w-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Maximized Typing Master-Style Split Workspace (Zero Page Scroll) */}
      <div className="flex-1 min-h-0 w-full max-w-6xl mx-auto px-3 sm:px-5 lg:px-6 py-3.5 flex flex-col overflow-hidden">
        <div className="relative flex-1 min-h-0 rounded-2xl border-2 border-slate-400/75 dark:border dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_18px_42px_-12px_rgba(15,23,42,0.24),0_6px_16px_-4px_rgba(30,41,59,0.12)] dark:shadow-none flex flex-col overflow-hidden">
        {/* Subtle pause overlay inside the typing pane */}
        {isPaused && (
          <div className="absolute inset-0 z-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4 p-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/25">
              <PauseIcon className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Test Paused
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Timer is stopped. Click Resume to continue from where you left
                off.
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePause}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm cursor-pointer"
              >
                <PlayIcon className="w-4 h-4" />
                <span>Resume Test</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onEnsureFullscreen();
                  finalizeTest();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                <CheckCircleIcon className="w-4 h-4" />
                <span>Submit</span>
              </button>
            </div>
          </div>
        )}

        {/* TOP HALF: Reference Passage */}
        <div className="flex-[1.25] min-h-0 flex flex-col border-b-2 border-indigo-300 dark:border-slate-800 bg-slate-50/85 dark:bg-slate-900/40">
          <div className="shrink-0 flex items-center justify-between gap-2 px-4 sm:px-6 py-1.5 border-b border-slate-300 dark:border-slate-800/80 bg-slate-200/75 dark:bg-slate-800/40">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-400">
              Passage
            </span>
          </div>

          <div
            ref={passageContainerRef}
            className={`passage-scroll flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-4 select-none ${
              isHindi
                ? "font-mangal text-lg sm:text-[21px] leading-[1.72]"
                : "font-exam-en text-[19px] sm:text-[22px] leading-[1.58] tracking-[0.005em]"
            }`}
          >
            <div className={usesEnterLoop ? "space-y-1.5" : ""}>
              {passageBlocks.map((block, blockIdx) => {
                const isWaitingAtThisBlockEnd =
                  usesEnterLoop &&
                  needsEnterForNextBlock &&
                  blockIdx === completedBlocks - 1;

                return (
                  <div
                    key={`block-${blockIdx}`}
                    className="flex flex-wrap gap-x-1 gap-y-0.5"
                  >
                    {block.words.map((word, localIdx) => {
                      const index = block.offset + localIdx;
                      const isCompleted = index < completedWords.length;
                      const isActive =
                        !needsEnterForNextBlock && index === activeWordIndex;
                      const missedRequiredEnter =
                        isCompleted &&
                        expectedEnterIndices.has(index) &&
                        completedTokens[index]?.terminator === "space";
                      const isMatched =
                        isCompleted &&
                        !missedRequiredEnter &&
                        normalizeUnicode(completedWords[index] ?? "") ===
                          normalizeUnicode(word);

                      let wordClass =
                        "rounded px-0.5 transition-colors duration-100 ";

                      if (settings.wordHighlight) {
                        if (isActive) {
                          wordClass +=
                            "bg-indigo-100 dark:bg-indigo-900/75 text-indigo-950 dark:text-indigo-50 ring-2 ring-indigo-500/60 dark:ring-indigo-500/50 font-semibold";
                        } else if (isCompleted && isMatched) {
                          wordClass += "text-emerald-700 dark:text-emerald-400";
                        } else if (isCompleted && !isMatched) {
                          wordClass +=
                            "text-rose-700 dark:text-rose-400 bg-rose-100/80 dark:bg-rose-950/40 line-through decoration-rose-500/80 dark:decoration-rose-400/70";
                        } else {
                          wordClass += "text-slate-900 dark:text-slate-300";
                        }
                      } else {
                        wordClass += "text-slate-900 dark:text-slate-200";
                      }

                      return (
                        <span
                          key={`${index}-${word}`}
                          ref={isActive ? activeWordRef : undefined}
                          className={wordClass}
                        >
                          {word}
                        </span>
                      );
                    })}

                    {usesEnterLoop && (
                      <span
                        ref={isWaitingAtThisBlockEnd ? activeWordRef : undefined}
                        className={`inline-flex items-center self-center ml-1 px-2 py-0.5 rounded-md font-sans text-[11px] font-extrabold select-none transition-all ${
                          isWaitingAtThisBlockEnd
                            ? "bg-indigo-600 text-white ring-2 ring-indigo-400 shadow-sm animate-soft-pulse"
                            : "bg-slate-200/90 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700"
                        }`}
                      >
                        ↵ Enter
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM HALF: Non-Scrollable Typing Area (Typing Master feel) */}
        <div className="flex-1 min-h-0 flex flex-col bg-white dark:bg-slate-900 transition-colors">
          <div className="shrink-0 flex items-center justify-between gap-2 px-4 sm:px-6 py-1.5 border-b border-indigo-200 dark:border-slate-800/80 bg-indigo-100/80 dark:bg-slate-900">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-400">
              Type Here
            </span>
            <div className="flex items-center gap-2 min-h-[18px]">
              {blockedNotice ? (
                <span className="inline-flex items-center rounded-full bg-rose-100 border border-rose-400 dark:border-transparent dark:bg-rose-950/80 px-2 py-0.5 text-[10px] font-bold text-rose-800 dark:text-rose-300">
                  {blockedNotice}
                </span>
              ) : (
                <span className="text-[11px] font-medium text-indigo-900/70 dark:text-slate-500">
                  {!hasStarted
                    ? "Timer starts on first keystroke"
                    : settings.backspaceMode === "disabled"
                    ? "Forward-only mode"
                    : `Current word edit enabled (from char ${currentWordStartIndex})`}
                </span>
              )}
            </div>
          </div>

          <textarea
            ref={textareaRef}
            value={typedText}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onCompositionStart={handleCompositionStart}
            onCompositionEnd={handleCompositionEnd}
            onSelect={clampSelectionToCurrentWord}
            onClick={clampSelectionToCurrentWord}
            onPaste={(e) => {
              e.preventDefault();
              flashNotice("Paste disabled");
            }}
            onDrop={(e) => e.preventDefault()}
            disabled={isPaused}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            autoComplete="off"
            lang={isHindi ? "hi" : "en"}
            placeholder={
              isHindi
                ? "यहाँ टाइप करना शुरू करें..."
                : "Start typing the passage here..."
            }
            className={`flex-1 min-h-0 w-full resize-none overflow-hidden bg-transparent px-5 sm:px-7 pt-4 pb-4 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none ${
              isHindi
                ? "font-mangal text-lg sm:text-[21px] leading-[1.72]"
                : "font-exam-en text-[19px] sm:text-[22px] leading-[1.58] tracking-[0.005em]"
            }`}
          />
        </div>
      </div>
      </div>
    </div>
  );
}
