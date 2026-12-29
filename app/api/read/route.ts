import { readPaper } from "@/lib/read/readPaper";
import { PAPER_KINDS, type PaperKind } from "@/lib/types";

export const maxDuration = 60;

const MAX_BYTES = 4 * 1024 * 1024;

export type ReadError = "no_key" | "too_large" | "bad_image" | "unreadable" | "service_down";

const reply = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const fail = (error: ReadError, status: number) => reply({ error }, status);

export async function POST(request: Request): Promise<Response> {
  if (!process.env.ANTHROPIC_API_KEY) return fail("no_key", 503);

  const form = await request.formData().catch(() => null);
  const kind = PAPER_KINDS.find((k): k is PaperKind => k === form?.get("kind"));
  const image = form?.get("image");
  if (!kind || !(image instanceof File)) return fail("bad_image", 400);
  if (image.size > MAX_BYTES) return fail("too_large", 413);

  // Held in memory for this request only. Never written to disk or a log.
  const bytes = Buffer.from(await image.arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return fail("bad_image", 400);

  try {
    const paper = await readPaper(kind, bytes.toString("base64"));
    return paper ? reply({ paper }) : fail("unreadable", 422);
  } catch (error) {
    // The type only: messages can contain what was on the paper.
    console.error("Reading failed:", error instanceof Error ? error.constructor.name : "unknown");
    return fail("service_down", 502);
  }
}
