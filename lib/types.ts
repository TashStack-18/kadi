/**
 * The contract between the two tracks. Change it only after telling the other
 * person, because screens (Tashvi) and logic (Bhavesh) both depend on it.
 */

export const PAPER_KINDS = ["pan", "passbook", "pf", "death_certificate"] as const;
export type PaperKind = (typeof PAPER_KINDS)[number];

export const PAPER_LABELS: Record<PaperKind, string> = {
  pan: "PAN card",
  passbook: "Bank passbook",
  pf: "PF record",
  death_certificate: "Death certificate",
};

/** Every field is what the paper says, exactly as printed. null = not on the paper or unreadable. */
export interface PaperFields {
  name: string | null;
  fatherName: string | null;
  /** YYYY-MM-DD */
  dateOfBirth: string | null;
  /** YYYY-MM-DD */
  dateOfDeath: string | null;
  pan: string | null;
  accountNumber: string | null;
  uan: string | null;
  bankName: string | null;
  nominee: string | null;
}

export interface Paper {
  kind: PaperKind;
  fields: PaperFields;
  /** Fields the reader was not sure about. The family must check these. */
  unclear: (keyof PaperFields)[];
}

export type NameVerdict =
  | "same"
  | "initials"
  | "added_word"
  | "spelling_variant"
  | "unsure"
  | "different";

export interface NameMatch {
  a: string;
  b: string;
  verdict: NameVerdict;
  /** 0 to 1. For sorting and tests; do not show it to families as a probability. */
  score: number;
  /** One plain sentence saying why. */
  reason: string;
}

/**
 * strong = a shared number. weak = only personal details agree.
 * unproven = nothing links them, or a paper is missing.
 * conflict = a detail that should agree does not.
 */
export type LinkStrength = "strong" | "weak" | "unproven" | "conflict";

export interface ChainLink {
  from: PaperKind;
  to: PaperKind;
  strength: LinkStrength;
  /** Plain words, with any number masked, e.g. "Same account number (ending 4821)". */
  basis: string;
}

export type ClaimKind = "bank" | "epf";

export interface Difference {
  /** The paper compared against the reference paper. */
  paper: PaperKind;
  reference: PaperKind;
  match: NameMatch;
  holdsUp: ClaimKind[];
}

export interface Fix {
  /** 1 = do this first. */
  order: number;
  paper: PaperKind | null;
  title: string;
  office: string;
  proof: string[];
  holdsUp: ClaimKind[];
  /** Ids from lib/rules/rules.ts */
  ruleIds: string[];
}

/** What the family said about a name the matcher was not sure of. */
export type FamilyAnswer = "same_person" | "different_person" | "not_sure";

export interface CaseInput {
  papers: Paper[];
  answers: Partial<Record<PaperKind, FamilyAnswer>>;
  /** null = the family does not know yet. */
  bankHasNominee: boolean | null;
}

export interface CaseResult {
  reference: PaperKind | null;
  differences: Difference[];
  chain: ChainLink[];
  /** Papers the family still has to answer about before we give any fix for them. */
  questions: PaperKind[];
  /** Papers treated as belonging to someone else. Never auto-fixed. */
  excluded: PaperKind[];
  fixes: Fix[];
}

export type SourceLevel =
  /** Read on the official page or document. */
  | "official"
  /** Only read in news, a law site or a guide. */
  | "secondary"
  /** Could not be confirmed. The screen must say so. */
  | "unconfirmed";

export interface Rule {
  id: string;
  topic: ClaimKind | "death_certificate" | "affidavit";
  /** Plain words, safe to show to a family. */
  text: string;
  /** What the family must watch out for, or null. */
  caution: string | null;
  source: string;
  url: string;
  level: SourceLevel;
  /** YYYY-MM-DD */
  checkedOn: string;
}
