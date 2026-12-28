"use client";

import { TypingResult } from "@/lib/types";
import { getPassages } from "@/data/passages";
import { formatDateTime, formatTimer } from "@/lib/typingMetrics";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  HistoryIcon,
  RotateCcwIcon,
  XCircleIcon,
} from "./Icons";

/**
 * Post-test Results & Analytics screen.
 * Shows QUALIFIED / NOT QUALIFIED banner (WPM-only rule), all speed/mistake metrics,
 * Retry / Next Level / History actions, and word-by-word passage comparison breakdown.
 */
interface ResultViewProps {
  result: TypingResult;
  onRetry: () => void;
  onNextLevel: () => void;
  onBackToLevels: () => void;
  onOpenHistory: () => void;
}

export function ResultView({
  result,
  onRetry,
  onNextLevel,
  onBackToLevels,
  onOpenHistory,
}: ResultViewProps) {
  const isQualified = result.status === "QUALIFIED";
  const isHindi = result.language === "hindi";
  const maxLevelInTrack = getPassages(result.language, result.track).length;
  const hasNextLevel = result.level < maxLevelInTrack;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 sm:pt-5 sm:pb-10 space-y-5">
      {/* Status Banner */}
      <div
        className={`rounded-3xl border-2 dark:border p-5 sm:p-7 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.22),0_4px_12px_-4px_rgba(30,41,59,0.1)] dark:shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-5 ${
          isQualified
            ? "bg-gradient-to-br from-emerald-100/90 via-white to-teal-50 dark:from-emerald-950/60 dark:via-slate-900 dark:to-teal-950/40 border-emerald-500 dark:border-emerald-800"
            : "bg-gradient-to-br from-rose-100/90 via-white to-orange-50 dark:from-rose-950/50 dark:via-slate-900 dark:to-orange-950/30 border-rose-500 dark:border-rose-800"
        }`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 border-2 dark:border-transparent shadow-md ${
              isQualified
                ? "bg-emerald-600 border-emerald-700 text-white shadow-emerald-500/30"
                : "bg-rose-600 border-rose-700 text-white shadow-rose-500/30"
            }`}
          >
            {isQualified ? (
              <CheckCircleIcon className="w-8 h-8" />
            ) : (
              <XCircleIcon className="w-8 h-8" />
            )}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider shadow-sm ${
                  isQualified
                    ? "bg-emerald-600 text-white"
                    : "bg-rose-600 text-white"
                }`}
              >
                {result.status}
              </span>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 capitalize">
                {result.language} • {result.track} • Level {result.level}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {isQualified
                ? "Congratulations! You Qualified This Test"
                : "Keep Practicing — Almost There!"}
            </h1>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Qualification Rule (WPM Only):{" "}
              <strong className="font-bold text-slate-900 dark:text-white">
                {result.netWpm.toFixed(1)} WPM
              </strong>{" "}
              achieved. Completed on {formatDateTime(result.timestamp)}.
            </p>
          </div>
        </div>

        {/* Highlight Net WPM */}
        <div className="flex items-center gap-5 shrink-0">
          <div className="rounded-2xl bg-white/90 dark:bg-transparent border-2 dark:border-0 px-5 py-2.5 dark:p-0 text-center md:text-right shadow-sm dark:shadow-none border-slate-300/80">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Final Net WPM
            </div>
            <div
              className={`text-4xl sm:text-5xl font-mono font-extrabold tabular-nums ${
                isQualified
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {result.netWpm.toFixed(1)}
            </div>
          </div>
        </div>
      </div>

      {/* Exact Required Result Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <MetricCard
          label="Total Words Typed"
          value={String(result.totalWordsTyped)}
          accent="slate"
        />
        <MetricCard
          label="Correct Words"
          value={String(result.correctWords)}
          accent="emerald"
        />
        <MetricCard
          label="Omissions"
          value={String(result.omissions)}
          accent="orange"
        />
        <MetricCard
          label="Full Mistake"
          value={String(result.fullMistakes)}
          accent="rose"
        />
        <MetricCard
          label="Half Mistake"
          value={String(result.halfMistakes)}
          accent="amber"
        />
        <MetricCard
          label="Gross Speed"
          value={`${result.grossSpeed.toFixed(1)} WPM`}
          accent="blue"
        />
        <MetricCard
          label="WPM (Net)"
          value={`${result.netWpm.toFixed(1)} WPM`}
          accent={isQualified ? "emerald" : "rose"}
        />
        <MetricCard
          label="Accuracy"
          value={`${result.accuracy.toFixed(1)}%`}
          accent="indigo"
        />
        <MetricCard
          label="Backspace Count"
          value={String(result.backspaceCount)}
          accent="slate"
        />
        <MetricCard
          label="Time Taken"
          value={formatTimer(result.elapsedSeconds)}
          accent="slate"
          sub={`Set: ${result.durationMinutes} min`}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-2xl border-[1.5px] dark:border-0 border-indigo-800 bg-indigo-600 hover:bg-indigo-700 px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/25 dark:shadow-sm transition-colors cursor-pointer"
        >
          <RotateCcwIcon className="w-4 h-4" />
          <span>Retry Level {result.level}</span>
        </button>

        {hasNextLevel && (
          <button
            type="button"
            onClick={onNextLevel}
            className="inline-flex items-center gap-2 rounded-2xl border-[1.5px] dark:border-0 border-emerald-800 bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-md shadow-emerald-500/25 dark:shadow-sm transition-colors cursor-pointer"
          >
            <span>Next Level ({result.level + 1})</span>
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={onBackToLevels}
          className="inline-flex items-center gap-2 rounded-2xl border-[1.5px] dark:border border-slate-400/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 px-5 py-3 text-sm font-bold text-slate-800 dark:text-slate-200 shadow-sm transition-colors cursor-pointer"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Levels</span>
        </button>

        <button
          type="button"
          onClick={onOpenHistory}
          className="inline-flex items-center gap-2 rounded-2xl border-[1.5px] dark:border border-indigo-400 dark:border-slate-800 bg-indigo-50 dark:bg-slate-900 hover:bg-indigo-100 dark:hover:bg-slate-800 px-5 py-3 text-sm font-bold text-indigo-800 dark:text-slate-200 shadow-sm transition-colors cursor-pointer ml-auto"
        >
          <HistoryIcon className="w-4 h-4" />
          <span>View History</span>
        </button>
      </div>

      {/* Formula Note */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/70 border-[1.5px] dark:border border-indigo-200 dark:border-slate-800 px-4 py-3 text-xs text-slate-700 dark:text-slate-400 shadow-sm dark:shadow-none">
        <strong className="text-indigo-900 dark:text-slate-200">
          Scoring Formula:
        </strong>{" "}
        Actual space-separated words counted. Gross Speed = Total Words ÷ Time
        (min). Penalty = Full Mistakes + Omissions + (Half Mistakes ÷ 2). Net
        WPM = max(0, (Total Words − Penalty) ÷ Time). Qualification depends only
        on Net WPM (Hindi ≥ 25, English ≥ 30).
      </div>

      {/* Word-by-Word Comparison Breakdown */}
      {result.comparison.length > 0 && (
        <div className="rounded-3xl border-2 dark:border border-slate-300/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_12px_30px_-10px_rgba(15,23,42,0.16)] dark:shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Passage Comparison Breakdown
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Correct
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                Half Mistake
              </span>
              <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                Full / Extra
              </span>
              <span className="inline-flex items-center gap-1.5 text-orange-700 dark:text-orange-400">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                Omission
              </span>
            </div>
          </div>

          <div
            className={`passage-scroll max-h-80 overflow-y-auto flex flex-wrap gap-2 leading-relaxed text-base sm:text-lg p-1 ${
              isHindi ? "font-mangal" : "font-exam-en"
            }`}
          >
            {result.comparison.map((item, idx) => {
              if (item.kind === "correct") {
                return (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-300/80 dark:border-emerald-800/50"
                  >
                    {item.expected}
                  </span>
                );
              }
              if (item.kind === "half-mistake") {
                return (
                  <span
                    key={idx}
                    title={`Half mistake (${item.reason ?? "minor"}) — Expected: ${item.expected}, Typed: ${item.typed}`}
                    className="px-2 py-0.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border border-amber-400 dark:border-amber-700"
                  >
                    <span className="line-through opacity-70 mr-1">
                      {item.typed}
                    </span>
                    <span className="font-bold">{item.expected}</span>
                  </span>
                );
              }
              if (item.kind === "omission") {
                return (
                  <span
                    key={idx}
                    title="Omission (skipped word)"
                    className="px-2 py-0.5 rounded-lg bg-orange-50 dark:bg-orange-950/60 text-orange-800 dark:text-orange-300 border border-dashed border-orange-500 dark:border-orange-700"
                  >
                    [{item.expected}]
                  </span>
                );
              }
              if (item.kind === "extra") {
                return (
                  <span
                    key={idx}
                    title="Extra word inserted"
                    className="px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-200 border border-rose-400 dark:border-rose-700 line-through"
                  >
                    {item.typed}
                  </span>
                );
              }
              return (
                <span
                  key={idx}
                  title={`Full mistake — Expected: ${item.expected}, Typed: ${item.typed}`}
                  className="px-2 py-0.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 border border-rose-400 dark:border-rose-700"
                >
                  <span className="line-through opacity-70 mr-1">
                    {item.typed}
                  </span>
                  <span className="font-bold">{item.expected}</span>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  accent: "slate" | "emerald" | "rose" | "amber" | "orange" | "blue" | "indigo";
  sub?: string;
}

const ACCENT_MAP: Record<MetricCardProps["accent"], string> = {
  slate: "text-slate-900 dark:text-white",
  emerald: "text-emerald-700 dark:text-emerald-400",
  rose: "text-rose-700 dark:text-rose-400",
  amber: "text-amber-700 dark:text-amber-400",
  orange: "text-orange-700 dark:text-orange-400",
  blue: "text-blue-700 dark:text-blue-400",
  indigo: "text-indigo-700 dark:text-indigo-400",
};

const CARD_SURFACE_MAP: Record<MetricCardProps["accent"], string> = {
  slate:
    "bg-white border-slate-300/95 dark:bg-slate-900 dark:border-slate-800",
  emerald:
    "bg-emerald-50/70 border-emerald-400/90 dark:bg-slate-900 dark:border-slate-800",
  rose:
    "bg-rose-50/70 border-rose-400/90 dark:bg-slate-900 dark:border-slate-800",
  amber:
    "bg-amber-50/70 border-amber-400/90 dark:bg-slate-900 dark:border-slate-800",
  orange:
    "bg-orange-50/70 border-orange-400/90 dark:bg-slate-900 dark:border-slate-800",
  blue:
    "bg-blue-50/70 border-blue-400/90 dark:bg-slate-900 dark:border-slate-800",
  indigo:
    "bg-indigo-50/70 border-indigo-400/90 dark:bg-slate-900 dark:border-slate-800",
};

function MetricCard({ label, value, accent, sub }: MetricCardProps) {
  return (
    <div
      className={`rounded-2xl border-[1.5px] dark:border p-4 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.14)] dark:shadow-sm ${CARD_SURFACE_MAP[accent]}`}
    >
      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
        {label}
      </div>
      <div
        className={`mt-1.5 text-2xl font-mono font-extrabold tabular-nums ${ACCENT_MAP[accent]}`}
      >
        {value}
      </div>
      {sub && (
        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
          {sub}
        </div>
      )}
    </div>
  );
}
