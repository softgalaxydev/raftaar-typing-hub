import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  KeyboardIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Raftaar Typing Hub (Raftar Typing Hub / RaftarTypingHub) by Dhivixa Technologies — a free Hindi & English typing paragraph practice platform for Computer Operator Typing and government exams in Raebareli and across India.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Raftaar Typing Hub — Free Hindi & English Typing Practice",
    description:
      "Free online Hindi & English typing test and paragraph practice platform by Dhivixa Technologies for competitive government exams.",
    url: "/about",
    type: "website",
  },
};

const examGroups = [
  {
    title: "State & Court Exams",
    exams: [
      "UP Police Computer Operator",
      "UPSSSC Junior Assistant",
      "UPPSC APS",
      "UP Police ASI Clerk",
      "Bihar Beltron DEO",
      "BSSC Inter Level",
      "Allahabad High Court RO / ARO",
      "Patna High Court Assistant",
      "Bihar Civil Court Clerk",
      "MP CPCT",
    ],
  },
  {
    title: "Central Govt & Defence",
    exams: [
      "SSC CGL",
      "SSC CHSL",
      "CRPF HCM (Backspace Disabled)",
      "BSF HCM",
      "CISF ASI & HCM",
      "RRB NTPC",
      "EPFO SSA",
      "NTA JNU / IGNOU Junior Assistant",
    ],
  },
  {
    title: "Regional Exams",
    exams: [
      "Rajasthan High Court LDC",
      "RSSB LDC",
      "RSMSSB IA",
      "DSSSB LDC / Junior Assistant",
      "Delhi Police HCM",
      "HSSC Clerk",
      "MP High Court Assistant Grade 3",
    ],
  },
];

const faqs = [
  {
    question: "Is Raftaar Typing Hub (Raftar Typing Hub) completely free?",
    answer:
      "Yes. Both Raftaar Typing and Raftar Typing Hub users can practice all 80 Beginner to Advance Hindi and English levels completely free without any login, registration, or hidden charges.",
  },
  {
    question: "Which exams can I practice for on RaftarTypingHub?",
    answer:
      "Students can practice clean typing paragraphs for Computer Operator Typing and major competitive exams including SSC CGL/CHSL, UP Police, UPSSSC, CPCT, High Court, Beltron, CRPF HCM, RRB NTPC, and state clerk tests.",
  },
  {
    question: "What are the qualifying WPM targets and timer options?",
    answer:
      "Tests default to 15 minutes with preset options and a custom 1 to 60 minute timer. Qualifying targets are 25 WPM for Hindi and 30 WPM for English, with full mistake breakdown and accuracy tracking.",
  },
  {
    question: "Who built Raftaar Typing Hub?",
    answer:
      "Raftaar Typing Hub is created and maintained by Dhivixa Technologies (Dhivixa) to help students in Raebareli and across India build accurate typing speed with distraction-free practice.",
  },
];

// FAQPage structured data helps Google display helpful Q&As directly in search results
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-200 via-slate-100 to-indigo-100/60 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b-2 border-indigo-200/80 dark:border-b dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <KeyboardIcon className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                Raftaar Typing Hub
              </div>
              <div className="text-[11px] font-semibold text-indigo-700/90 dark:text-slate-400">
                By: Dhivixa Technologies
              </div>
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border-[1.5px] border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Hero Card */}
        <section className="rounded-3xl border-2 border-indigo-200/90 dark:border dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 p-6 sm:p-9 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.16)] dark:shadow-none space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            About{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Raftaar Typing Hub
            </span>
          </h1>
          <p className="text-[15px] sm:text-[17px] font-medium text-slate-600 dark:text-slate-300 leading-[1.78] tracking-[0.005em] max-w-3xl">
            <strong className="font-bold text-slate-900 dark:text-white">
              Raftaar Typing Hub
            </strong>{" "}
            is a free online Hindi &amp; English typing test and practice
            platform created by{" "}
            <strong className="font-bold text-indigo-700 dark:text-indigo-400">
              Dhivixa Technologies
            </strong>{" "}
            &amp; also searched as{" "}
            <strong className="font-bold text-slate-900 dark:text-white">
              Raftar Typing Hub
            </strong>{" "}
            /{" "}
            <strong className="font-bold text-slate-900 dark:text-white">
              RaftaarTypingHub
            </strong>
            . Whether you type{" "}
            <strong className="font-bold text-slate-900 dark:text-white">
              Raftaar Typing
            </strong>{" "}
            or{" "}
            <strong className="font-bold text-slate-900 dark:text-white">
              Raftar Typing
            </strong>
            , our goal is simple: give every student clean, fast, and
            exam-focused{" "}
            <strong className="font-bold text-slate-900 dark:text-white">
              typing paragraph
            </strong>{" "}
            practice without distractions.
          </p>

          <div className="pt-3 space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Select Language to Start Typing
            </div>

            {/* Compact EN / HI Typing Cards matching the Home screen style */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              <Link
                href="/"
                className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-slate-300/95 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-4 py-3 shadow-[0_8px_20px_-8px_rgba(15,23,42,0.18)] dark:shadow-none hover:-translate-y-0.5 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-[0_12px_24px_-8px_rgba(37,99,235,0.28)] transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-linear-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-sm shadow-blue-500/30 font-extrabold text-xs shrink-0">
                    EN
                  </div>
                  <div className="min-w-0 leading-tight">
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      English Typing
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      40 Levels • 30 WPM
                    </div>
                  </div>
                </div>
                <ArrowRightIcon className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>

              <Link
                href="/"
                className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-slate-300/95 dark:border-slate-700 bg-white dark:bg-slate-950/70 px-4 py-3 shadow-[0_8px_20px_-8px_rgba(15,23,42,0.18)] dark:shadow-none hover:-translate-y-0.5 hover:border-orange-500 dark:hover:border-orange-500 hover:shadow-[0_12px_24px_-8px_rgba(249,115,22,0.28)] transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-linear-to-br from-orange-500 to-rose-600 text-white flex items-center justify-center shadow-sm shadow-orange-500/30 font-mangal font-bold text-base shrink-0">
                    अ
                  </div>
                  <div className="min-w-0 leading-tight">
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      Hindi Typing
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      40 Levels • 25 WPM
                    </div>
                  </div>
                </div>
                <ArrowRightIcon className="w-4 h-4 text-slate-400 group-hover:text-orange-600 dark:group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            </div>

            {/* Polished Dhivixa Technologies link */}
            <div>
              <a
                href="https://dhivixa.blogspot.com/?m=1#about"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border-[1.5px] border-indigo-300/90 dark:border-indigo-700/80 bg-linear-to-r from-indigo-50 via-white to-blue-50 dark:from-indigo-950/60 dark:via-slate-900 dark:to-slate-900 px-4 py-2 text-xs sm:text-sm font-bold text-indigo-700 dark:text-indigo-300 shadow-sm dark:shadow-none hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md hover:shadow-indigo-500/15 transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0" />
                <span>Visit Dhivixa Technologies</span>
                <span
                  aria-hidden="true"
                  className="text-xs leading-none text-indigo-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Key Highlights */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border-2 border-slate-300/90 dark:border dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 flex items-center justify-center">
              <KeyboardIcon className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              80 Structured Levels
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              20 Beginner and 20 Advance lessons each in Hindi and English —
              from basic rows to full exam passages.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-slate-300/90 dark:border dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 flex items-center justify-center">
              <ClockIcon className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Accurate Minute Timers
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Default 15-minute exam mode with quick presets and a custom 1 to
              60 minute timer, plus Backspace Off or Current Word rules.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-slate-300/90 dark:border dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-5 space-y-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
              <CheckCircleIcon className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Live WPM &amp; Mistake Analysis
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Instant Net WPM, Gross Speed, Accuracy, Full/Half mistakes,
              omissions, and word-by-word comparison saved on your device.
            </p>
          </div>
        </section>

        {/* Exam Coverage */}
        <section className="rounded-3xl border-2 border-slate-300/90 dark:border dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Exams Supported for Practice
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Built for{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                Computer Operator Typing
              </strong>{" "}
              aspirants, learners preparing for{" "}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                Raebareli
              </strong>{" "}
              and regional skill tests, and candidates across India targeting
              government typing exams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {examGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/60 p-4 space-y-2.5"
              >
                <h3 className="text-sm font-extrabold text-indigo-700 dark:text-indigo-300">
                  {group.title}
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {group.exams.map((exam) => (
                    <li key={exam} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0"
                      />
                      <span>{exam}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Mini FAQ */}
        <section className="rounded-3xl border-2 border-slate-300/90 dark:border dark:border-slate-800 bg-white/95 dark:bg-slate-900 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="border-t-2 border-slate-300/70 dark:border-t dark:border-slate-800/70 bg-white/85 dark:bg-transparent py-4 px-4 text-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="font-bold text-slate-800 dark:text-slate-200">
            Raftaar Typing Hub
          </span>
          <span className="text-slate-400 dark:text-slate-600">•</span>
          <a
            href="https://dhivixa.blogspot.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-700 dark:text-indigo-400 hover:underline underline-offset-2"
          >
            Dhivixa Technologies
          </a>
          <span className="text-slate-400 dark:text-slate-600">•</span>
          <Link
            href="/"
            className="font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-300 hover:underline underline-offset-2"
          >
            Home
          </Link>
        </div>
      </footer>
    </div>
  );
}
