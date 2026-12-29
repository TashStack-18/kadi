import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Courier_Prime, Kalam, Laila, Mukta, Rozha_One } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { Language, LanguageLink, StartLink } from "@/components/Language";
import { Logo } from "@/components/Logo";
import { language } from "@/lib/i18n/server";
import { pathIn } from "@/lib/i18n/translate";
import { ISSUES, SITE } from "@/lib/site";
import "./globals.css";

const anek = Anek_Devanagari({ subsets: ["latin", "devanagari"], axes: ["wdth"], variable: "--font-anek" });
const laila = Laila({ subsets: ["latin", "devanagari"], weight: "600", variable: "--font-laila" });
const pen = Kalam({ subsets: ["latin"], weight: "700", variable: "--font-pen" });
const typed = Courier_Prime({ subsets: ["latin"], weight: "700", variable: "--font-typed" });
// Only the Hindi pages use these two, so English pages do not load them.
const rozha = Rozha_One({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--font-rozha",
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
    <html
      lang={lang}
      className={`${anek.variable} ${laila.variable} ${pen.variable} ${typed.variable} ${rozha.variable} ${mukta.variable}`}
    >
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
              <LanguageLink />
              <StartLink />
            </nav>
          </header>
          {children}
          <footer className="site-footer">
            <div className="foot">
              <div>
                <Logo />
                <p>{t("Kadi helps families show that different names on different papers belong to one person.")}</p>
              </div>
              <nav aria-labelledby="foot-use">
                <h2 id="foot-use">{t("Use Kadi")}</h2>
                <ul>
                  <li>
                    <Link href={pathIn(lang, "/start")}>{t("Your papers")}</Link>
                  </li>
                  <li>
                    <Link href={pathIn(lang, "/sample")}>{t("An example family")}</Link>
                  </li>
                  <li>
                    <Link href={`${pathIn(lang, "/")}#questions`}>{t("Common questions")}</Link>
                  </li>
                </ul>
              </nav>
              <nav aria-labelledby="foot-about">
                <h2 id="foot-about">{t("About")}</h2>
                <ul>
                  <li>
                    <Link href={pathIn(lang, "/privacy")}>{t("Privacy and security")}</Link>
                  </li>
                  <li>
                    <a href={ISSUES}>{t("Report a problem")}</a>
                  </li>
                  <li>
                    <a href="https://github.com/TashStack-18/kadi">{t("Source code")}</a>
                  </li>
                </ul>
              </nav>
              <div>
                <h2>{t("Stay safe from fraud")}</h2>
                <p>{t("We never ask for an Aadhaar number, an OTP, a password or money.")}</p>
              </div>
            </div>
            <div className="legal">
              <p>{t("Kadi gives guidance, not legal advice. Steps vary by state and institution.")}</p>
              <p>{t("Made by Tashvi Adhlakha and Bhavesh Lakhmani for CodeSolstice 2026.")}</p>
            </div>
          </footer>
        </Language>
      </body>
    </html>
  );
}
