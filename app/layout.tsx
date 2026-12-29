import type { Metadata } from "next";
import { Anek_Devanagari, Anek_Latin, Public_Sans } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

const heading = Anek_Latin({ subsets: ["latin"], variable: "--font-heading" });
const hindi = Anek_Devanagari({ subsets: ["devanagari"], weight: "600", variable: "--font-hindi" });
const body = Public_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Kadi: many papers, one person",
  description:
    "Compare a family member's papers, see which name differences can hold up a claim, and what to correct first.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${hindi.variable} ${body.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            Kadi <span lang="hi">कड़ी</span>
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
