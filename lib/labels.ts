import { PAPER_LABELS, type PaperKind } from "@/lib/types";

/** "Bank passbook" becomes "bank passbook", but "PAN card" stays as it is. */
export function labelInSentence(kind: PaperKind): string {
  return PAPER_LABELS[kind].replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase());
}
