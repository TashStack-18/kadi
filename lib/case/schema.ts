import { z } from "zod";
import { PAPER_KINDS, type CaseInput, type PaperFields } from "@/lib/types";

const text = z.string().max(200).nullable();
const fields = z.object({
  name: text,
  fatherName: text,
  dateOfBirth: text,
  dateOfDeath: text,
  pan: text,
  accountNumber: text,
  uan: text,
  bankName: text,
  nominee: text,
} satisfies Record<keyof PaperFields, typeof text>);

const kind = z.enum(PAPER_KINDS);

export const caseInputSchema: z.ZodType<CaseInput> = z.object({
  papers: z
    .array(z.object({ kind, fields, unclear: z.array(fields.keyof()) }))
    .max(PAPER_KINDS.length)
    .refine((papers) => new Set(papers.map((p) => p.kind)).size === papers.length, "One of each paper"),
  answers: z.partialRecord(kind, z.enum(["same_person", "different_person", "not_sure"])),
  bankHasNominee: z.boolean().nullable(),
});
