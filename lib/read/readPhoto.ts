import type { ImageLike, Worker, WorkerOptions } from "tesseract.js";
import type { Paper, PaperKind } from "@/lib/types";
import { agree, findDetails, type Word } from "./findDetails";
import { toPaper } from "./schema";

/** Our own copies of the reader's files (scripts/copy-reader.mjs), so no other site is contacted. */
const OWN_FILES: Partial<WorkerOptions> = {
  workerPath: "/reader/worker.min.js",
  corePath: "/reader",
  langPath: "/reader",
  workerBlobURL: false,
};

export async function openReader(options: Partial<WorkerOptions> = OWN_FILES): Promise<Worker> {
  const { createWorker } = await import("tesseract.js");
  return createWorker("eng", 1, options);
}

async function lines(reader: Worker, photo: ImageLike, mode: "4" | "11"): Promise<Word[][]> {
  await reader.setParameters({ tessedit_pageseg_mode: mode as never });
  // Straightening helps columns of text but can break up ruled tables, so each mode covers the other.
  const { data } = await reader.recognize(photo, { rotateAuto: mode === "4" }, { blocks: true });
  return (data.blocks ?? []).flatMap((block) =>
    block.paragraphs.flatMap((paragraph) =>
      paragraph.lines.map((line) => line.words.map(({ text, confidence, bbox }) => ({ text, confidence, ...bbox }))),
    ),
  );
}

/** Reads one photo on this device. Null when nothing useful was found. */
export async function readPhoto(reader: Worker, kind: PaperKind, photo: ImageLike): Promise<Paper | null> {
  const scattered = findDetails(kind, await lines(reader, photo, "11"));
  const page = findDetails(kind, await lines(reader, photo, "4"));
  const paper = toPaper(kind, agree(kind, scattered, page));
  return Object.values(paper.fields).some(Boolean) ? paper : null;
}
