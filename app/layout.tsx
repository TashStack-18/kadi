import type { Metadata, Viewport } from "next";
import { Courier_Prime, Mukta, Tiro_Devanagari_Hindi } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

const heading = Tiro_Devanagari_Hindi({ subsets: ["latin", "devanagari"], weight: "400", variable: "--font-heading" });
const body = Mukta({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-body" });
const typed = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-typed" });

export const metadata: Metadata = {
  title: "Kadi: when names don't match, start here",
  description:
    "Compare a family member's papers, see which name differences can hold up a claim, and what to correct first.",
};

export const viewport: Viewport = { themeColor: "#cfe3d9" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${typed.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            <svg viewBox="0 0 44 24" aria-hidden="true">
              <rect x="2" y="4" width="24" height="16" rx="8" />
              <rect x="18" y="4" width="24" height="16" rx="8" />
            </svg>
            Kadi <span lang="hi">कड़ी</span>
          </Link>
        </header>
        {children}
        <footer className="site-footer">
          <p>Kadi gives guidance, not legal advice. Steps vary by state and institution.</p>
          <p>Made by Tashvi Adhlakha and Bhavesh Lakhmani for CodeSolstice 2026.</p>
        </footer>
      </body>
    </html>
  );
}
