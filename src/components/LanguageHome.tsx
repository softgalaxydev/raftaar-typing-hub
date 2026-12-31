"use client";

import Link from "next/link";
import { Language, QUALIFY_WPM, TypingResult } from "@/lib/types";
import { getPassages } from "@/data/passages";
import { ProgressMap } from "@/lib/storage";
import { formatDateTime } from "@/lib/typingMetrics";
import { ArrowRightIcon, HistoryIcon, ShieldCheckIcon } from "./Icons";

// Fresh, uniquely phrased Home guide data (strictly below Recent Test History; richer than /about)
const HOME_EXAM_CATEGORIES = [
  {
    label: "State, Police & Court Tests",
    text: "UP Police Computer Operator, UP Police ASI Clerk, UPSSSC Junior Assistant, UPPSC APS, UPPSC RO/ARO, Bihar Beltron DEO, BSSC Inter Level, Allahabad High Court RO/ARO, Patna High Court Assistant, Bihar Civil Court Clerk, Jharkhand High Court Clerk, MP CPCT, MP High Court Assistant Grade 3, and CG High Court AG-3.",
  },
  {
    label: "Central Govt & Defence Tests",
    text: "SSC CGL, SSC CHSL, SSC Stenographer, CRPF HCM (strict Backspace Off practice), BSF HCM, CISF ASI & HCM, ITBP HCM, SSB HCM, RRB NTPC, EPFO SSA, NTA JNU / IGNOU Junior Assistant, AIIMS LDC / JAA, and Kendriya Vidyalaya (KVS) JSA.",
  },
  {
    label: "Regional & State Clerk Tests",
    text: "Rajasthan High Court LDC, RSSB LDC, RSMSSB Informatics Assistant (IA), DSSSB LDC / Junior Assistant, Delhi Police HCM, HSSC Clerk, UKSSSC Junior Assistant, and state secretariat clerk typing skill tests.",
  },
];

const HOME_GUIDE_FAQS = [
  {
    q: "Do I need to pay or create an account to use Raftaar Typing Hub?",
    a: "No. Everything on Raftaar Typing Hub — also found online under Raftar Typing Hub, RaftaarTypingHub, and RaftarTypingHub — stays completely open and free with zero registration, ads clutter, or subscription walls.",
  },
  {
    q: "Can I adjust test timing and Backspace rules like a real exam hall?",
    a: "Yes. Every session starts with a quick 5-minute default timer, while preset buttons (1, 2, 5, 10, 15, and 30 minutes) and a custom whole-minute selector up to 60 minutes let you match exact exam durations. You can also toggle Backspace between Disabled and Only Current Word.",
  },
  {
    q: "Which competitive exams benefit from practicing these typing paragraphs?",
    a: "Candidates preparing for Computer Operator Typing and skill tests such as SSC CGL, SSC CHSL, UP Police, UPSSSC Junior Assistant, UPPSC APS, MP CPCT, Allahabad High Court, Patna High Court, Bihar Beltron DEO, CRPF HCM, BSF HCM, RRB NTPC, EPFO SSA, Rajasthan LDC, DSSSB, and Delhi Police HCM can build real fluency here.",
  },
  {
    q: "How does scoring calculate speed, accuracy, and qualification?",
    a: "Speed tracks actual space-separated words typed per minute. Once a test ends, the report displays Gross Speed, Net WPM, Accuracy, Correct Words, Full Mistakes, Half Mistakes, Omissions, Backspace usage, and a color-coded passage breakdown. Passing benchmarks are 25 WPM in Hindi and 30 WPM in English.",
  },
  {
    q: "Where are my past test results stored and who maintains this platform?",
    a: "Your latest 30 attempts and best scores per level stay privately inside your own browser storage on your device. Raftaar Typing Hub is created and maintained by Dhivixa Technologies (Dhivixa) for learners in Raebareli and students across India.",
  },
];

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

      {/* Minimal Editorial SEO Line + Default-Closed Guide (strictly below Recent Test History) */}
      <section className="pt-5 border-t border-slate-300/70 dark:border-slate-800/80 space-y-2.5 text-center sm:text-left">
        {/* Single subtle visible brand line — zero box, zero clutter */}
        <p className="text-xs sm:text-[13px] font-medium text-slate-600 dark:text-slate-400 leading-relaxed">
          <strong className="font-bold text-slate-800 dark:text-slate-200">
            Raftaar Typing Hub
          </strong>{" "}
          is a free online Hindi &amp; English typing test &amp; practice
          platform by{" "}
          <strong className="font-semibold text-indigo-700 dark:text-indigo-400">
            Dhivixa Technologies
          </strong>{" "}
          — also searched as{" "}
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Raftar Typing Hub
          </span>
          ,{" "}
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            RaftaarTypingHub
          </span>{" "}
          &amp;{" "}
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            RaftarTypingHub
          </span>
          .
        </p>

        {/* Detailed guide (open by default for maximum SEO visibility; users can collapse it) */}
        <details open className="group">
          <summary className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 cursor-pointer list-none select-none transition-colors">
            <span>
              Explore typing guide, features &amp; supported exams
            </span>
            <span
              aria-hidden="true"
              className="text-xs leading-none transition-transform duration-200 group-open:rotate-180"
            >
              ▾
            </span>
          </summary>

          <div className="mt-4 pt-4 border-t border-slate-300/60 dark:border-slate-800/70 text-left space-y-5 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-relaxed">
            {/* Unique rewritten overview */}
            <p>
              Whether you search for{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                Raftaar Typing
              </strong>{" "}
              or{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                Raftar Typing
              </strong>
              , this clean browser-based workspace built by{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                Dhivixa
              </strong>{" "}
              helps beginners and exam aspirants from{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                Raebareli
              </strong>{" "}
              and every part of India sharpen accuracy without distracting popups
              or login barriers. Progress smoothly from basic home-row drills to
              long, exam-style{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                typing paragraphs
              </strong>{" "}
              tailored for{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                Computer Operator Typing
              </strong>{" "}
              and clerical recruitment tests.
            </p>

            {/* 3-Column borderless editorial layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
              <div className="space-y-1.5">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  Lessons &amp; Timer Controls
                </h2>
                <p>
                  Includes 80 unlocked levels — 20 Beginner and 20 Advance each
                  in Hindi and English. Practice starts at a quick 5-minute
                  default with presets (1, 2, 5, 10, 15, and 30 min) plus a
                  custom stepper up to 60 minutes, seamless endless passage
                  looping, live word highlight toggle, and paragraph-based Enter
                  rules on multi-paragraph levels.
                </p>
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  Metrics &amp; Qualifying Rules
                </h2>
                <p>
                  Every completed session reports total words typed, correct
                  words, omissions, full mistakes, half mistakes, backspace
                  count, Gross Speed, Net WPM, and accuracy percentage alongside
                  a complete passage comparison. Qualifying targets are{" "}
                  <strong className="text-slate-800 dark:text-slate-200">
                    25 WPM (Hindi)
                  </strong>{" "}
                  and{" "}
                  <strong className="text-slate-800 dark:text-slate-200">
                    30 WPM (English)
                  </strong>
                  , with your latest 30 tests saved locally on your device.
                </p>
              </div>
              <div className="space-y-1.5">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  Practice Mindset
                </h2>
                <p>
                  Real exam confidence comes from steady rhythm and clean
                  accuracy rather than rushed guessing. Start with daily
                  10-minute focus runs using Backspace Locked to eliminate
                  repeated typos, track mistakes in your saved history, and
                  switch to fullscreen mode whenever you want a calm test-hall
                  experience in light or dark theme.
                </p>
              </div>
            </div>

            {/* Comprehensive clean prose exam directory (34 exams, zero pill clutter) */}
            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/70 space-y-2.5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Supported Competitive &amp; Government Exams
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {HOME_EXAM_CATEGORIES.map((cat) => (
                  <div key={cat.label} className="space-y-1">
                    <h3 className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                      {cat.label}
                    </h3>
                    <p>{cat.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean inline Q&As */}
            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/70 space-y-2.5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Common Questions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                {HOME_GUIDE_FAQS.map((item) => (
                  <div key={item.q} className="space-y-0.5">
                    <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {item.q}
                    </h3>
                    <p>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-500">
                Built with care by Dhivixa Technologies • Raebareli &amp; All India
              </span>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 font-bold text-indigo-700 dark:text-indigo-400 hover:underline underline-offset-2"
              >
                <span>Visit About page</span>
                <ArrowRightIcon className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </details>
      </section>
    </div>
  );
}
