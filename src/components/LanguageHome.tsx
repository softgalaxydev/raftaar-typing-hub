"use client";

import { Language, QUALIFY_WPM, TypingResult } from "@/lib/types";
import { getPassages } from "@/data/passages";
import { ProgressMap } from "@/lib/storage";
import { formatDateTime } from "@/lib/typingMetrics";
import { ArrowRightIcon, HistoryIcon, ShieldCheckIcon } from "./Icons";

/**
 * Landing Home Screen — lets users pick English or Hindi Typing
 * and displays a quick summary of their 4 most recent completed tests.
 */
interface LanguageHomeProps {
  progress: ProgressMap;
  history: TypingResult[];
  onSelectLanguage: (lang: Language) => void;
  onOpenHistory: () => void;
}

export function LanguageHome({
  progress,
  history,
  onSelectLanguage,
  onOpenHistory,
}: LanguageHomeProps) {
  const countStats = (lang: Language) => {
    let qualifiedCount = 0;
    let bestWpm = 0;
    for (const [key, val] of Object.entries(progress)) {
      if (key.startsWith(`${lang}:`)) {
        if (val.qualified) qualifiedCount++;
        if (val.bestNetWpm > bestWpm) bestWpm = val.bestNetWpm;
      }
    }
    return { qualifiedCount, bestWpm };
  };

  const englishStats = countStats("english");
  const hindiStats = countStats("hindi");
  const englishTotalLevels =
    getPassages("english", "beginner").length +
    getPassages("english", "advance").length;
  const hindiTotalLevels =
    getPassages("hindi", "beginner").length +
    getPassages("hindi", "advance").length;
  const recentTests = history.slice(0, 4);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Clean Focused Hero Headline */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          Master{" "}
          <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
            Hindi & English
          </span>{" "}
          Typing with Us
        </h1>
        <p className="text-sm sm:text-base font-semibold tracking-wide text-slate-600 dark:text-slate-400">
          Select Language
        </p>
      </div>

      {/* Ultra-Compact, Elevated Language Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
        {/* English Card */}
        <button
          type="button"
          onClick={() => onSelectLanguage("english")}
          className="group relative text-left rounded-2xl border-2 border-slate-300/95 dark:border-slate-700/90 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.22),0_4px_10px_-2px_rgba(15,23,42,0.1)] dark:shadow-[0_16px_34px_-10px_rgba(0,0,0,0.65)] hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-10px_rgba(37,99,235,0.32),0_8px_16px_-4px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_22px_42px_-12px_rgba(59,130,246,0.35)] hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-200 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30"
        >
          <div className="absolute -top-16 -right-16 w-36 h-36 rounded-full bg-blue-500/10 dark:bg-blue-500/15 blur-3xl group-hover:scale-110 transition-transform duration-300" />
          <div className="relative flex flex-col justify-between space-y-3.5">
            <div className="flex items-start justify-between gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/30 font-bold text-sm">
                EN
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-400/70 dark:border-emerald-800/70 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                <ShieldCheckIcon className="w-3 h-3" />
                Qualify: {QUALIFY_WPM.english} WPM
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              English Typing
            </h2>

            <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Levels
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                  {englishTotalLevels} Unlocked
                </div>
              </div>
              <div>
                <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Qualified
                </div>
                <div className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {englishStats.qualifiedCount}/{englishTotalLevels}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Best WPM
                </div>
                <div className="text-xs sm:text-sm font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                  {englishStats.bestWpm > 0
                    ? englishStats.bestWpm.toFixed(1)
                    : "—"}
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
              <span>Open English Dashboard</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </div>
          </div>
        </button>

        {/* Hindi Card */}
        <button
          type="button"
          onClick={() => onSelectLanguage("hindi")}
          className="group relative text-left rounded-2xl border-2 border-slate-300/95 dark:border-slate-700/90 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.22),0_4px_10px_-2px_rgba(15,23,42,0.1)] dark:shadow-[0_16px_34px_-10px_rgba(0,0,0,0.65)] hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-10px_rgba(234,88,12,0.32),0_8px_16px_-4px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_22px_42px_-12px_rgba(249,115,22,0.35)] hover:border-orange-500 dark:hover:border-orange-500 transition-all duration-200 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-500/30"
        >
          <div className="absolute -top-16 -right-16 w-36 h-36 rounded-full bg-orange-500/10 dark:bg-orange-500/15 blur-3xl group-hover:scale-110 transition-transform duration-300" />
          <div className="relative flex flex-col justify-between space-y-3.5">
            <div className="flex items-start justify-between gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-rose-600 text-white flex items-center justify-center shadow-md shadow-orange-500/30 font-mangal font-bold text-lg">
                हि
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-400/70 dark:border-emerald-800/70 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                <ShieldCheckIcon className="w-3 h-3" />
                Qualify: {QUALIFY_WPM.hindi} WPM
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
              Hindi Typing
            </h2>

            <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Levels
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                  {hindiTotalLevels} Unlocked
                </div>
              </div>
              <div>
                <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Qualified
                </div>
                <div className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {hindiStats.qualifiedCount}/{hindiTotalLevels}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Best WPM
                </div>
                <div className="text-xs sm:text-sm font-bold text-orange-700 dark:text-orange-400 tabular-nums">
                  {hindiStats.bestWpm > 0
                    ? hindiStats.bestWpm.toFixed(1)
                    : "—"}
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 group-hover:translate-x-1 transition-transform">
              <span>Open Hindi Dashboard</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </div>
          </div>
        </button>
      </div>

      {/* Recent History Preview */}
      {recentTests.length > 0 && (
        <div className="rounded-3xl border-2 dark:border border-slate-300/95 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.2),0_4px_12px_-4px_rgba(30,41,59,0.08)] dark:shadow-sm overflow-hidden">
          <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <HistoryIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Recent Test History
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenHistory}
              className="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              View All History →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-indigo-100/75 dark:bg-slate-800/60 border-b-2 dark:border-b border-indigo-200 dark:border-slate-800 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-400">
                <tr>
                  <th className="py-3.5 pl-5 pr-4">Test</th>
                  <th className="py-3.5 px-3">Date</th>
                  <th className="py-3.5 px-3 text-right">Words</th>
                  <th className="py-3.5 px-3 text-right">Gross</th>
                  <th className="py-3.5 px-3 text-right">Net WPM</th>
                  <th className="py-3.5 px-3 text-right">Accuracy</th>
                  <th className="py-3.5 pl-3 pr-5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300 dark:divide-slate-800">
                {recentTests.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-indigo-100 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-3.5 pl-5 pr-4 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                      <span className="capitalize">{item.language}</span> •{" "}
                      <span className="capitalize text-slate-600 dark:text-slate-400 font-semibold">
                        {item.track}
                      </span>{" "}
                      L{item.level}
                    </td>
                    <td className="py-3.5 px-3 text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {formatDateTime(item.timestamp)}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-slate-800 dark:text-inherit">
                      {item.totalWordsTyped}
                    </td>
                    <td className="py-3.5 px-3 text-right tabular-nums text-slate-800 dark:text-slate-300">
                      {item.grossSpeed.toFixed(1)}
                    </td>
                    <td className="py-3.5 px-3 text-right font-extrabold tabular-nums text-slate-900 dark:text-white">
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
        </div>
      )}
    </div>
  );
}
