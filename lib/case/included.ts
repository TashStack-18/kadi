import type { CaseInput, CaseResult, Paper } from "@/lib/types";

/** Papers with a name that we treat as belonging to the same person. */
export function includedPapers(input: CaseInput, result: CaseResult): Paper[] {
  return input.papers.filter(
    (p) => p.fields.name?.trim() && !result.excluded.includes(p.kind) && !result.questions.includes(p.kind),
  );
}

/** There is something to swear to only when two papers belong together. */
export function canDraftAffidavit(input: CaseInput, result: CaseResult): boolean {
  return result.reference !== null && includedPapers(input, result).length > 1;
}
