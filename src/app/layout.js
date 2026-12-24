import { Suspense } from "react";
import localFont from "next/font/local";
import "./globals.css";
import SessionProviderWrapper from "./providers/SessionProviderWrapper";
import { SITE_URL, SITE_NAME, GRADE_RANGE } from "@/lib/seo";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const DEFAULT_TITLE = `WonderPupil — Fun, Safe Learning, ${GRADE_RANGE}`;
const DEFAULT_DESCRIPTION = `Interactive learning from ${GRADE_RANGE}: gamified lessons, quizzes and exams, progress reports for parents, and an ad-free space built for kids.`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

import { UIProvider } from "./providers/UIProvider";
import CookieManager from "./components/cookies/CookieManager";
import SpeechGuard from "./components/ui/SpeechGuard";
import TestSiteBanner from "./components/ui/TestSiteBanner";
import HtmlLang from "./i18n/HtmlLang";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <SessionProviderWrapper>
          <UIProvider>{children}</UIProvider>
        </SessionProviderWrapper>
        <CookieManager />
        <SpeechGuard />
        <HtmlLang />
        <TestSiteBanner />
      </body>
    </html>
  );
}
