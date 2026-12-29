import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Use your own papers | Kadi" };

export default function StartPage() {
  return (
    <main>
      <h1>Photo upload is not ready yet</h1>
      <p>We are still building this part. For now, you can see how Kadi works with a fictional family&rsquo;s papers.</p>
      <p>
        <Link href="/sample" className="button">
          Try the Rao family&rsquo;s papers
        </Link>
      </p>
    </main>
  );
}
