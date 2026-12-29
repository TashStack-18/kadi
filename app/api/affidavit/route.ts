import { analyseCase } from "@/lib/case/analyse";
import { canDraftAffidavit } from "@/lib/case/included";
import { caseInputSchema } from "@/lib/case/schema";
import { affidavitPdf } from "@/lib/pdf/affidavit";

/** Works out the result again here, so a changed request cannot put words in the draft. */
export async function POST(request: Request): Promise<Response> {
  const input = caseInputSchema.safeParse(await request.json().catch(() => null));
  if (!input.success) return Response.json({ error: "bad_input" }, { status: 400 });

  const result = analyseCase(input.data);
  if (!canDraftAffidavit(input.data, result)) return Response.json({ error: "not_enough_papers" }, { status: 422 });

  const pdf = await affidavitPdf(input.data, result);
  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="kadi-draft-affidavit.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
