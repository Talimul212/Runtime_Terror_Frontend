import type { Metadata } from "next";
import {
  Anek_Bangla,
  Bricolage_Grotesque,
  Schibsted_Grotesk,
} from "next/font/google";
import type { ReactNode } from "react";
import CareerBot from "@/components/careerbot/CareerBot";
import { SITE_URL } from "@/lib/config";
import { LangProvider } from "@/lib/i18n/client";
import { getLang, getWords } from "@/lib/i18n/server";
import StoreProvider from "@/store/StoreProvider";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

// Loaded by the browser only when a page has Bangla letters.
const anek = Anek_Bangla({
  subsets: ["bengali"],
  variable: "--font-anek",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SkillMatch | Jobs and learning resources for your skills",
    template: "%s | SkillMatch",
  },
  description:
    "SkillMatch helps students and fresh graduates find jobs and learning resources that fit their skills.",
  openGraph: { siteName: "SkillMatch", type: "website", locale: "en_US" },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const lang = await getLang();
  return (
    <html
      lang={lang}
      className={`${schibsted.variable} ${bricolage.variable} ${anek.variable}`}
    >
      <body>
        <LangProvider lang={lang} words={getWords(lang)}>
          <StoreProvider>
            {children}
            <CareerBot />
          </StoreProvider>
        </LangProvider>
      </body>
    </html>
  );
}
