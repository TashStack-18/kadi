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

export type Reading = Partial<Record<keyof PaperFields, string | null>> & { unclear: string[] };

/** Hindi digits (०-९) as 0-9. */
export const plainDigits = (text: string) => text.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x966));

/** Twelve digits in a name can only be an Aadhaar number that was not covered. */
const hasLongNumber = (value: string) => plainDigits(value).replace(/[\s-]/g, "").search(/\d{12}/) !== -1;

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
