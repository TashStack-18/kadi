import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main">
      <h1>This page is not here.</h1>
      <p>The link may be old or mistyped. Kadi never saves your papers, so none of them are at risk.</p>
      <div className="actions">
        <Link href="/" className="button">
          Go to the start
        </Link>
        <Link href="/start" className="button secondary">
          Use our own papers
        </Link>
      </div>
    </main>
  );
}
