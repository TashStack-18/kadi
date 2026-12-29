import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Courier_Prime, Kalam, Laila } from "next/font/google";
import Link from "next/link";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { SITE } from "@/lib/site";
import "./globals.css";

const anek = Anek_Devanagari({ subsets: ["latin", "devanagari"], axes: ["wdth"], variable: "--font-anek" });
const laila = Laila({ subsets: ["latin", "devanagari"], weight: "600", variable: "--font-laila" });
const pen = Kalam({ subsets: ["latin"], weight: "700", variable: "--font-pen" });
const typed = Courier_Prime({ subsets: ["latin"], weight: "700", variable: "--font-typed" });

const title = "Kadi: when names don't match, start here";
const description =
  "Compare a family member's papers, see which name differences can hold up a claim, and what to correct first.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s | Kadi" },
  description,
  applicationName: "Kadi",
  openGraph: { title, description, siteName: "Kadi", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f7ecd7" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Each visit gets its own security code (proxy.ts), so pages are made when asked for.
  await connection();
  return (
    <html lang="en" className={`${anek.variable} ${laila.variable} ${pen.variable} ${typed.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to the main part
        </a>
        <header className="site-header">
          <Link href="/" className="brand">
            <Logo />
          </Link>
          <nav aria-label="Main">
            <Link href="/sample">Example</Link>
            <Link href="/start">Your papers</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p>Kadi gives guidance, not legal advice. Steps vary by state and institution.</p>
          <p>
            <Link href="/privacy">Privacy and security</Link>
            <a href="https://github.com/TashStack-18/kadi">Source code</a>
          </p>
          <p>Made by Tashvi Adhlakha and Bhavesh Lakhmani for CodeSolstice 2026.</p>
        </footer>
      </body>
    </html>
  );
}
