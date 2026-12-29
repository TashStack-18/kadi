"use client";

import { useState } from "react";
import type { ReadError } from "@/app/api/read/route";
import { PAPER_KINDS, type CaseInput, type Paper, type PaperKind } from "@/lib/types";
import { CaseView } from "./CaseView";
import { PaperForm } from "./PaperForm";
import { PaperPhotos, type Photos } from "./PaperPhotos";

const PROBLEMS: Record<ReadError, string> = {
  no_key: "Photo reading is off right now. Please type the details.",
  too_large: "This photo was too large to read. Please type the details.",
  bad_image: "We could not open this photo. Please type the details.",
  unreadable: "We could not read this photo. Please type the details.",
  service_down: "Photo reading is not working right now. Please type the details.",
};

type Stage =
  | { name: "photos" }
  | { name: "form"; papers: Paper[]; problems: Partial<Record<PaperKind, string>>; bankHasNominee: boolean | null }
  | { name: "result"; input: CaseInput };

async function read(kind: PaperKind, photo: Blob): Promise<{ paper?: Paper; error?: ReadError }> {
  const body = new FormData();
  body.set("kind", kind);
  body.set("image", photo, "paper.jpg");
  try {
    return await (await fetch("/api/read", { method: "POST", body })).json();
  } catch {
    return { error: "service_down" };
  }
}

/** Everything lives in this component's memory, and is gone when the page closes. */
export function OwnPapers({ canRead }: { canRead: boolean }) {
  const [stage, setStage] = useState<Stage>({ name: "photos" });
  const [reading, setReading] = useState(false);

  const readAll = async (photos: Photos) => {
    setReading(true);
    const papers: Paper[] = [];
    const problems: Partial<Record<PaperKind, string>> = {};
    await Promise.all(
      PAPER_KINDS.map(async (kind) => {
        const photo = photos[kind];
        if (!photo) return;
        const { paper, error } = await read(kind, photo);
        if (paper) papers.push(paper);
        else problems[kind] = PROBLEMS[error ?? "service_down"] ?? PROBLEMS.service_down;
      }),
    );
    setReading(false);
    setStage({ name: "form", papers, problems, bankHasNominee: null });
    window.scrollTo(0, 0);
  };

  if (stage.name === "result") {
    const { input } = stage;
    return (
      <main className="wide">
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
    <main>
      {stage.name === "photos" ? (
        <PaperPhotos
          canRead={canRead}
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
