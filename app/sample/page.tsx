import type { Metadata } from "next";
import { CaseView } from "@/components/CaseView";
import { raoCase } from "@/lib/sample/rao";

export const metadata: Metadata = {
  title: "The Rao family's papers",
  description: "Walk through a made-up family's papers: what differs, what still links them, and what to fix first.",
  alternates: { canonical: "/sample" },
};

export default function SamplePage() {
  return (
    <main id="main" className="wide">
      <CaseView input={raoCase} note="This is an example. The Rao family and their papers are fictional." />
    </main>
  );
}
