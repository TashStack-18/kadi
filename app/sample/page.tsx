import type { Metadata } from "next";
import { CaseView } from "@/components/CaseView";
import { raoCase } from "@/lib/sample/rao";

export const metadata: Metadata = { title: "The Rao family's papers | Kadi" };

export default function SamplePage() {
  return (
    <main className="wide">
      <CaseView input={raoCase} note="This is an example. The Rao family and their papers are fictional." />
    </main>
  );
}
