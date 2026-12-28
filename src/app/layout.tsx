import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";

// UI font (headers, buttons, stats cards)
const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-exam-en",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Single source of truth for canonical & Open Graph URLs (set NEXT_PUBLIC_SITE_URL after deploy)
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://raftaar-typing-hub.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Raftaar Typing Hub — Free Hindi & English Online Typing Test & Practice",
    template: "%s | Raftaar Typing Hub",
  },
  description:
    "Practice free Hindi and English typing online with Beginner to Advance levels, accurate minute timers, live WPM & accuracy tracking, detailed mistake analysis, and government exam typing test practice.",
  keywords: [
    "Raftaar Typing Hub",
    "Raftar Typing Hub",
    "Raftaar Typing",
    "Raftar Typing",
    "RaftaarTypingHub",
    "RaftarTypingHub",
    "Hindi typing test",
    "English typing test",
    "online typing test",
    "free typing test",
    "typing speed test",
    "typing practice online",
    "typing paragraph",
    "Hindi English typing practice",
    "government exam typing test",
    "Computer Operator Typing",
    "SSC typing test",
    "SSC CGL typing test",
    "SSC CHSL typing test",
    "CPCT typing test",
    "UPSSSC typing test",
    "High Court typing test",
    "Beltron typing test",
    "CRPF typing test",
    "Rajasthan LDC typing test",
    "Raebareli Typing",
    "15 minute typing test",
    "10 minute typing test",
    "WPM typing speed test",
    "typing accuracy test",
    "learn typing free",
    "beginner to advance typing course",
    "Dhivixa",
    "Dhivixa Typing",
    "Dhivixa Technologies",
  ],
  authors: [{ name: "Dhivixa Technologies", url: "https://dhivixa.blogspot.com" }],
  creator: "Dhivixa Technologies",
  publisher: "Dhivixa Technologies",
  alternates: {
    canonical: "/",
  },
  // Google Search Console ownership verification tag
  verification: {
    google: "v6OYTUrHV3OIJyC6KyZXDJXugiEnDl0Xiu22aZ4_YuA",
  },
  // Browser tab icon, Apple touch icon, and Google Search favicon
  icons: {
    icon: "/RTH_icon.jpeg",
    shortcut: "/RTH_icon.jpeg",
    apple: "/RTH_icon.jpeg",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Raftaar Typing Hub",
    title:
      "Raftaar Typing Hub — Free Hindi & English Online Typing Test & Practice",
    description:
      "Master Hindi and English typing free with Beginner to Advance structured levels, real-time WPM & accuracy scoring, custom timers, and government exam practice passages.",
    locale: "en_IN",
    images: [
      {
        url: "/RTH_icon.jpeg",
        alt: "Raftaar Typing Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raftaar Typing Hub — Free Hindi & English Typing Test",
    description:
      "Free online Hindi & English typing test with 80 Beginner to Advance levels, WPM tracking, mistake breakdown & test history.",
    images: ["/RTH_icon.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

// JSON-LD structured data helps Google understand Raftaar Typing Hub as a free educational web app
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Raftaar Typing Hub",
  alternateName: [
    "Raftar Typing Hub",
    "Raftaar Typing",
    "Raftar Typing",
    "RaftaarTypingHub",
    "RaftarTypingHub",
  ],
  url: SITE_URL,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  inLanguage: ["en", "hi"],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  description:
    "Free online Hindi and English typing test and practice platform with 80 Beginner to Advance levels, custom timers, real-time WPM and accuracy analytics, and government exam passages.",
  creator: {
    "@type": "Organization",
    name: "Dhivixa Technologies",
    url: "https://dhivixa.blogspot.com",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${notoSansDevanagari.variable} ${sourceSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
