import type { Metadata } from "next";
import { ResultView } from "@/components/ResultView";
import { raoAnsweredCase, raoResult } from "@/lib/sample/rao-result";

export const metadata: Metadata = { title: "The Rao family's papers | Kadi" };

export default function SamplePage() {
  return (
    <main className="wide">
      <ResultView
        input={raoAnsweredCase}
        result={raoResult}
        note="The Rao family and their papers are fictional. This early version shows a result we prepared by hand."
      />
    </main>
  );
}
