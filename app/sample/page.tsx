import type { Metadata } from "next";
import { ResultView } from "@/components/ResultView";
import { raoAnsweredCase, raoResult } from "@/lib/sample/rao-result";

export const metadata: Metadata = { title: "The Rao family's papers | Kadi" };

export default function SamplePage() {
  return (
    <main className="wide">
      <p className="tag">Example. The Rao family and their papers are fictional.</p>
      <ResultView input={raoAnsweredCase} result={raoResult} />
    </main>
  );
}
