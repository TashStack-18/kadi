import type { Metadata, Viewport } from "next";
import { Anek_Devanagari, Courier_Prime, Kalam } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import "./globals.css";

const anek = Anek_Devanagari({ subsets: ["latin", "devanagari"], axes: ["wdth"], variable: "--font-anek" });
const pen = Kalam({ subsets: ["latin"], weight: "700", variable: "--font-pen" });
const typed = Courier_Prime({ subsets: ["latin"], weight: "700", variable: "--font-typed" });

export const metadata: Metadata = {
  title: "Kadi: when names don't match, start here",
  description:
    "Compare a family member's papers, see which name differences can hold up a claim, and what to correct first.",
};

export const viewport: Viewport = { themeColor: "#ffb800" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anek.variable} ${pen.variable} ${typed.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            <Logo />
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
