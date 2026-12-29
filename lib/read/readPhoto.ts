import type { ImageLike, Worker, WorkerOptions } from "tesseract.js";
import type { Paper, PaperKind } from "@/lib/types";
import { clearGrid } from "./clearGrid";
import { agree, fillIn, findDetails, needsHindi, type Word } from "./findDetails";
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

async function lines(reader: Worker, photo: ImageLike, mode: "4" | "11", straighten: boolean): Promise<Word[][]> {
  await reader.setParameters({ tessedit_pageseg_mode: mode as never });
  const { data } = await reader.recognize(photo, { rotateAuto: straighten }, { blocks: true });
  return (data.blocks ?? []).flatMap((block) =>
    block.paragraphs.flatMap((paragraph) =>
      paragraph.lines.map((line) => line.words.map(({ text, confidence, bbox }) => ({ text, confidence, ...bbox }))),
    ),
  );
}

/** A copy of the photo without the ruled lines of a table. */
async function withoutGrid(photo: ImageLike): Promise<ImageLike> {
  const image = await createImageBitmap(photo as Blob);
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext("2d")!;
  context.drawImage(image, 0, 0);
  image.close();
  const picture = context.getImageData(0, 0, canvas.width, canvas.height);
  clearGrid(picture.data, canvas.width, canvas.height);
  context.putImageData(picture, 0, 0);
  return canvas;
}

/** Reads one photo on this device. Null when nothing useful was found. */
export async function readPhoto(
  reader: Worker,
  kind: PaperKind,
  photo: ImageLike,
  clear = withoutGrid,
): Promise<Paper | null> {
  const look = async (image: ImageLike, straightenBoth: boolean) => {
    // Straightening helps columns of text but can break up ruled tables, so each mode covers the other.
    const scattered = findDetails(kind, await lines(reader, image, "11", straightenBoth));
    return agree(kind, scattered, findDetails(kind, await lines(reader, image, "4", true)));
  };
  await reader.reinitialize("eng");
  let reading = await look(photo, false);
  if (needsHindi(kind, reading)) {
    // The Hindi letters are fetched the first time only. If that fails, the English reading still stands.
    const both = await reader
      .reinitialize("eng+hin")
      .then(async () => look(await clear(photo), true))
      .catch(() => null);
    if (both) reading = fillIn(kind, reading, both);
  }
  const paper = toPaper(kind, reading);
  return Object.values(paper.fields).some(Boolean) ? paper : null;
}
