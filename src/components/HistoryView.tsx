"use client";

import { useState } from "react";
import { Language, MAX_HISTORY_ITEMS, TypingResult } from "@/lib/types";
import { formatDateTime } from "@/lib/typingMetrics";
import {
  ArrowLeftIcon,
  HistoryIcon,
  TrashIcon,
} from "./Icons";

/**
 * Saved Test History screen (up to MAX_HISTORY_ITEMS stored in localStorage).
 * Supports filtering by language (All / English / Hindi), opening any row's full breakdown,
 * and clearing history with inline confirmation.
 */
interface HistoryViewProps {
  history: TypingResult[];
  onBack: () => void;
  onSelectResult: (item: TypingResult) => void;
  onClearHistory: () => void;
}

export function HistoryView({
  history,
  onBack,
  onSelectResult,
  onClearHistory,
}: HistoryViewProps) {
  const [filterLang, setFilterLang] = useState<"all" | Language>("all");
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered =
    filterLang === "all"
      ? history
      : history.filter((item) => item.language === filterLang);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border-[1.5px] dark:border border-slate-400/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm dark:shadow-none transition-colors cursor-pointer"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Test History
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Automatically saves your last {MAX_HISTORY_ITEMS} completed tests
              on this device ({history.length}/{MAX_HISTORY_ITEMS} stored).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-200/90 dark:bg-slate-800 border-[1.5px] dark:border-0 border-slate-300 p-1 shadow-sm dark:shadow-none">
            {(["all", "english", "hindi"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setFilterLang(lang)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                  filterLang === lang
                    ? "bg-white dark:bg-slate-900 text-indigo-700 dark:text-white border border-indigo-300/80 dark:border-transparent shadow-sm"
                    : "text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {history.length > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border-[1.5px] dark:border border-rose-500 dark:border-rose-800 bg-rose-100 dark:bg-rose-950/50 px-3.5 py-2 text-xs font-bold text-rose-800 dark:text-rose-300 hover:bg-rose-200 dark:hover:bg-rose-900/60 shadow-sm dark:shadow-none transition-colors cursor-pointer"
            >
              <TrashIcon className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}

          {confirmClear && (
            <div className="inline-flex items-center gap-1.5 rounded-xl border-[1.5px] dark:border border-rose-500 dark:border-rose-700 bg-rose-100 dark:bg-rose-950/70 px-3 py-1.5 shadow-sm dark:shadow-none">
              <span className="text-xs font-bold text-rose-900 dark:text-rose-200">
                Delete all?
              </span>
              <button
                type="button"
                onClick={() => {
                  onClearHistory();
                  setConfirmClear(false);
                }}
                className="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-2 py-0.5 rounded-lg bg-white border border-slate-300 dark:border-transparent dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold cursor-pointer"
              >
                No
              </button>
            </div>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-400/80 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center space-y-2 shadow-[0_12px_30px_-10px_rgba(15,23,42,0.14)] dark:shadow-none">
          <HistoryIcon className="w-10 h-10 mx-auto text-indigo-500 dark:text-slate-400" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-200">
            No test records yet
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Complete any English or Hindi typing level and your detailed result
            will be saved here automatically.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl border-2 dark:border border-slate-300/95 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.2),0_4px_12px_-4px_rgba(30,41,59,0.08)] dark:shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-indigo-100/75 dark:bg-slate-800/60 border-b-2 dark:border-b border-indigo-200 dark:border-slate-800 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-400">
                <tr>
                  <th className="py-3.5 pl-5 pr-3">#</th>
                  <th className="py-3.5 px-3">Date & Time</th>
                  <th className="py-3.5 px-3">Test</th>
                  <th className="py-3.5 px-3 text-right">Words</th>
                  <th className="py-3.5 px-3 text-right">Correct</th>
                  <th className="py-3.5 px-3 text-right">Omit</th>
                  <th className="py-3.5 px-3 text-right">Full / Half</th>
                  <th className="py-3.5 px-3 text-right">Bksp</th>
                  <th className="py-3.5 px-3 text-right">Gross</th>
                  <th className="py-3.5 px-3 text-right">Net WPM</th>
                  <th className="py-3.5 px-3 text-right">Acc %</th>
                  <th className="py-3.5 pl-3 pr-5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300 dark:divide-slate-800">
                {filtered.map((item, idx) => (
                  <tr
                    key={item.id}
                    onClick={() => onSelectResult(item)}
                    className="hover:bg-indigo-100 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 pl-5 pr-3 text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="py-3.5 px-3 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {formatDateTime(item.timestamp)}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span className="font-bold text-slate-900 dark:text-white capitalize">
                        {item.language}
                      </span>{" "}
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 capitalize">
                        {item.track} L{item.level}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-slate-800 dark:text-inherit">
                      {item.totalWordsTyped}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-emerald-700 dark:text-emerald-400 font-bold">
                      {item.correctWords}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-orange-700 dark:text-orange-400 font-semibold">
                      {item.omissions}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums whitespace-nowrap">
                      <span className="text-rose-700 dark:text-rose-400 font-bold">
                        {item.fullMistakes}
                      </span>{" "}
                      /{" "}
                      <span className="text-amber-700 dark:text-amber-400 font-bold">
                        {item.halfMistakes}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-slate-600 dark:text-slate-400">
                      {item.backspaceCount}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-slate-800 dark:text-inherit">
                      {item.grossSpeed.toFixed(1)}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums font-extrabold text-slate-900 dark:text-white">
                      {item.netWpm.toFixed(1)}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums font-semibold text-slate-800 dark:text-inherit">
                      {item.accuracy.toFixed(1)}%
                    </td>
                    <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border dark:border-transparent ${
                          item.status === "QUALIFIED"
                            ? "bg-emerald-100 border-emerald-400 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
                            : "bg-rose-100 border-rose-400 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300"
                        }`}
                      >
                        {item.status === "QUALIFIED"
                          ? "Qualified"
                          : "NQ"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 text-xs font-medium text-slate-600 dark:text-slate-400">
            Tip: Click any row to open its full report card and word comparison.
          </div>
        </div>
      )}
    </div>
  );
}
