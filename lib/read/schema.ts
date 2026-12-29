import { z } from "zod";
import type { Paper, PaperFields, PaperKind } from "@/lib/types";

/** The only details we ask for on each paper. Nothing else is read or typed in. */
export const FIELDS = {
  pan: ["name", "fatherName", "pan"],
  passbook: ["name", "accountNumber"],
  pf: ["name", "accountNumber", "pan"],
  death_certificate: ["name", "fatherName"],
} as const satisfies Record<PaperKind, readonly (keyof PaperFields)[]>;

export const blankFields: PaperFields = {
  name: null,
  fatherName: null,
  dateOfBirth: null,
  dateOfDeath: null,
  pan: null,
  accountNumber: null,
  uan: null,
  bankName: null,
  nominee: null,
};

export function readingSchema(kind: PaperKind) {
  const fields = Object.fromEntries(FIELDS[kind].map((field) => [field, z.string().nullable()]));
  return z.object({ ...fields, unclear: z.array(z.string()) });
}

export type Reading = Partial<Record<keyof PaperFields, string | null>> & { unclear: string[] };

/** Twelve digits in a name can only be an Aadhaar number that was not covered. */
const hasLongNumber = (value: string) => value.replace(/[\s-]/g, "").search(/\d{12}/) !== -1;

export function toPaper(kind: PaperKind, reading: Reading): Paper {
  const wanted: readonly (keyof PaperFields)[] = FIELDS[kind];
  const fields = { ...blankFields };
  const unclear = new Set(wanted.filter((field) => reading.unclear.includes(field)));
  for (const field of wanted) {
    const value = reading[field]?.trim().slice(0, 200) || null;
    if (value && (field === "name" || field === "fatherName") && hasLongNumber(value)) unclear.add(field);
    else fields[field] = value;
  }
  return { kind, fields, unclear: [...unclear] };
}
