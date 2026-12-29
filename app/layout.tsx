import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Courier_Prime, Kalam, Laila, Mukta, Tiro_Devanagari_Hindi } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { Language, LanguageSwitch } from "@/components/Language";
import { Logo } from "@/components/Logo";
import { language } from "@/lib/i18n/server";
import { pathIn } from "@/lib/i18n/translate";
import { SITE } from "@/lib/site";
import "./globals.css";

const anek = Anek_Devanagari({ subsets: ["latin", "devanagari"], axes: ["wdth"], variable: "--font-anek" });
const laila = Laila({ subsets: ["latin", "devanagari"], weight: "600", variable: "--font-laila" });
const pen = Kalam({ subsets: ["latin"], weight: "700", variable: "--font-pen" });
const typed = Courier_Prime({ subsets: ["latin"], weight: "700", variable: "--font-typed" });
// Only the Hindi pages use these two, so English pages do not load them.
const tiro = Tiro_Devanagari_Hindi({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--font-tiro",
  preload: false,
});
const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-mukta",
  preload: false,
});

const title = "Kadi: when names don’t match, start here";
const description =
  "Compare a family member’s papers, see which name differences can hold up a claim, and what to correct first.";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await language();
  return {
    metadataBase: new URL(SITE),
    title: { default: t(title), template: "%s | Kadi" },
    description: t(description),
    applicationName: "Kadi",
    openGraph: {
      title: t(title),
      description: t(description),
      siteName: "Kadi",
      type: "website",
      locale: `${lang}_IN`,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#f7ecd7" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Reading the language also means each page is made when asked for, with its own security code (proxy.ts).
  const { lang, t } = await language();
  return (
    <html lang={lang} className={`${anek.variable} ${laila.variable} ${pen.variable} ${typed.variable} ${tiro.variable} ${mukta.variable}`}>
      <body>
        <Language lang={lang}>
          <a href="#main" className="skip">
            {t("Skip to the main part")}
          </a>
          <header className="site-header">
            <Link href={pathIn(lang, "/")} className="brand">
              <Logo />
            </Link>
            <nav aria-label={t("Main menu")}>
              <Link href={pathIn(lang, "/sample")}>{t("Example")}</Link>
              <Link href={pathIn(lang, "/start")}>{t("Your papers")}</Link>
              <Link href={pathIn(lang, "/privacy")}>{t("Privacy")}</Link>
            </nav>
            <LanguageSwitch />
          </header>
          {children}
          <footer className="site-footer">
            <p>{t("Kadi gives guidance, not legal advice. Steps vary by state and institution.")}</p>
            <p>
              <Link href={pathIn(lang, "/privacy")}>{t("Privacy and security")}</Link>
              <a href="https://github.com/TashStack-18/kadi">{t("Source code")}</a>
            </p>
            <p>{t("Made by Tashvi Adhlakha and Bhavesh Lakhmani for CodeSolstice 2026.")}</p>
          </footer>
        </Language>
      </body>
    </html>
  );
}
