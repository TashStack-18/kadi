"use client";

import { useEffect, useState } from "react";
import { openReader, readPhoto } from "@/lib/read/readPhoto";
import { PAPER_KINDS, type CaseInput, type Paper, type PaperKind } from "@/lib/types";
import { CaseView } from "./CaseView";
import { PaperForm } from "./PaperForm";
import { PaperPhotos, type Photos } from "./PaperPhotos";

const UNREADABLE = "We could not read this photo. Please type the details.";
const NOT_WORKING = "Photo reading did not start on this device. Please type the details.";

type Stage =
  | { name: "photos" }
  | { name: "form"; papers: Paper[]; problems: Partial<Record<PaperKind, string>>; bankHasNominee: boolean | null }
  | { name: "result"; input: CaseInput };

/** Everything lives in this component's memory, and is gone when the page closes. */
export function OwnPapers() {
  const [stage, setStage] = useState<Stage>({ name: "photos" });
  const [reading, setReading] = useState(false);

  // Changing the language or reloading would lose what was typed, so the browser asks first.
  const started = stage.name !== "photos";
  useEffect(() => {
    if (!started) return;
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", ask);
    return () => window.removeEventListener("beforeunload", ask);
  }, [started]);

  const readAll = async (photos: Photos) => {
    setReading(true);
    const papers: Paper[] = [];
    const problems: Partial<Record<PaperKind, string>> = {};
    const reader = await openReader().catch(() => null);
    for (const kind of PAPER_KINDS) {
      const photo = photos[kind];
      if (!photo) continue;
      const paper = reader && (await readPhoto(reader, kind, photo).catch(() => null));
      if (paper) papers.push(paper);
      else problems[kind] = reader ? UNREADABLE : NOT_WORKING;
    }
    await reader?.terminate();
    setReading(false);
    setStage({ name: "form", papers, problems, bankHasNominee: null });
    window.scrollTo(0, 0);
  };

  if (stage.name === "result") {
    const { input } = stage;
    return (
      <main id="main" className="wide">
        <CaseView
          input={input}
          onEdit={() =>
            setStage({ name: "form", papers: input.papers, problems: {}, bankHasNominee: input.bankHasNominee })
          }
        />
      </main>
    );
  }

  return (
    <main id="main">
      {stage.name === "photos" ? (
        <PaperPhotos
          reading={reading}
          onPhotos={readAll}
          onType={() => setStage({ name: "form", papers: [], problems: {}, bankHasNominee: null })}
        />
      ) : (
        <PaperForm
          papers={stage.papers}
          problems={stage.problems}
          bankHasNominee={stage.bankHasNominee}
          onDone={(input) => {
            setStage({ name: "result", input });
            window.scrollTo(0, 0);
          }}
        />
      )}
    </main>
  );
}
