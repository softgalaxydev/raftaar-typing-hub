import { TypingApp } from "@/components/TypingApp";

// Home-only FAQPage schema matching the visible expandable guide below Recent Test History
const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do I need to pay or create an account to use Raftaar Typing Hub?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Everything on Raftaar Typing Hub — also found online under Raftar Typing Hub, RaftaarTypingHub, and RaftarTypingHub — stays completely open and free with zero registration, ads clutter, or subscription walls.",
      },
    },
    {
      "@type": "Question",
      name: "Can I adjust test timing and Backspace rules like a real exam hall?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every session starts with a quick 5-minute default timer, while preset buttons (1, 2, 5, 10, 15, and 30 minutes) and a custom whole-minute selector up to 60 minutes let you match exact exam durations. You can also toggle Backspace between Disabled and Only Current Word.",
      },
    },
    {
      "@type": "Question",
      name: "Which competitive exams benefit from practicing these typing paragraphs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Candidates preparing for Computer Operator Typing and skill tests such as SSC CGL, SSC CHSL, UP Police, UPSSSC Junior Assistant, UPPSC APS, MP CPCT, Allahabad High Court, Patna High Court, Bihar Beltron DEO, CRPF HCM, BSF HCM, RRB NTPC, EPFO SSA, Rajasthan LDC, DSSSB, and Delhi Police HCM can build real fluency here.",
      },
    },
    {
      "@type": "Question",
      name: "How does scoring calculate speed, accuracy, and qualification?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Speed tracks actual space-separated words typed per minute. Once a test ends, the report displays Gross Speed, Net WPM, Accuracy, Correct Words, Full Mistakes, Half Mistakes, Omissions, Backspace usage, and a color-coded passage breakdown. Passing benchmarks are 25 WPM in Hindi and 30 WPM in English.",
      },
    },
    {
      "@type": "Question",
      name: "Where are my past test results stored and who maintains this platform?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your latest 30 attempts and best scores per level stay privately inside your own browser storage on your device. Raftaar Typing Hub is created and maintained by Dhivixa Technologies (Dhivixa) for learners in Raebareli and students across India.",
      },
    },
  ],
};

// Main home route — renders the full Raftaar Typing Hub client app + Home FAQPage schema.
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <TypingApp />
    </>
  );
}
