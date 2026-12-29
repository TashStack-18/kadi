import { labelInSentence } from "@/lib/labels";
import { matchNames } from "@/lib/match/names";
import type { ChainLink, LinkStrength, Paper, PaperKind } from "@/lib/types";

type Shared = "accountNumber" | "pan" | "fatherName";

const LINKS: { from: PaperKind; to: PaperKind; field: Shared }[] = [
  { from: "passbook", to: "pf", field: "accountNumber" },
  { from: "pf", to: "pan", field: "pan" },
  { from: "pan", to: "death_certificate", field: "fatherName" },
];

const WORDS: Record<Shared, string> = {
  accountNumber: "account number",
  pan: "PAN",
  fatherName: "father's name",
};

/** The full number in one form, or null when it is hidden, cut short or not usable as proof. */
function usableNumber(field: "accountNumber" | "pan", value: string): string | null {
  if (/[*•]|x{3}/i.test(value)) return null;
  const plain = value.replace(/[^a-z0-9]/gi, "").toUpperCase();
  if (field === "pan") return plain.length === 10 ? plain : null;
  if (plain.length < 6) return null;
  // Banks print the same account with and without zeros in front.
  return plain.replace(/^0+/, "") || null;
}

type Finding = Pick<ChainLink, "strength" | "basis">;

function compareNumbers(field: "accountNumber" | "pan", a: string, b: string): Finding {
  const [first, second] = [usableNumber(field, a), usableNumber(field, b)];
  if (!first || !second) return { strength: "unproven", basis: `The full ${WORDS[field]} is not on both papers` };
  if (first !== second) return { strength: "conflict", basis: `The two papers show a different ${WORDS[field]}` };
  const ending = b.replace(/[^a-z0-9]/gi, "").toUpperCase().slice(-4);
  return { strength: "strong", basis: `Same ${WORDS[field]} (ending ${ending})` };
}

function compareFathers(a: string, b: string): Finding {
  const { verdict } = matchNames(a, b);
  if (verdict === "same") return { strength: "weak", basis: `Same father's name (${a})` };
  if (verdict === "initials" || verdict === "spelling_variant") {
    return { strength: "weak", basis: `The father's name agrees (${a} and ${b})` };
  }
  return verdict === "different"
    ? { strength: "conflict", basis: `The two papers show a different father's name (${a} and ${b})` }
    : { strength: "unproven", basis: `We could not be sure the father's name agrees (${a} and ${b})` };
}

function compare(field: Shared, from: Paper, to: Paper): Finding {
  const a = from.fields[field]?.trim();
  const b = to.fields[field]?.trim();
  if (!a || !b) return { strength: "unproven", basis: `There is no ${WORDS[field]} on both papers to compare` };
  if (from.unclear.includes(field) || to.unclear.includes(field)) {
    return { strength: "unproven", basis: `Please check the ${WORDS[field]}. It was hard to read` };
  }
  return field === "fatherName" ? compareFathers(a, b) : compareNumbers(field, a, b);
}

export function buildChain(papers: Paper[]): ChainLink[] {
  return LINKS.map(({ from, to, field }) => {
    const first = papers.find((p) => p.kind === from);
    const second = papers.find((p) => p.kind === to);
    if (first && second) return { from, to, ...compare(field, first, second) };
    const missing = [!first && from, !second && to].filter((kind): kind is PaperKind => Boolean(kind));
    const strength: LinkStrength = "unproven";
    const names = missing.map((kind) => `the ${labelInSentence(kind)}`).join(" and ");
    return {
      from,
      to,
      strength,
      basis: `${names[0].toUpperCase()}${names.slice(1)} ${missing.length === 1 ? "is" : "are"} missing`,
    };
  });
}

export function hasStrongPath(chain: ChainLink[], from: PaperKind, to: PaperKind): boolean {
  const reached = new Set<PaperKind>([from]);
  const strong = chain.filter((link) => link.strength === "strong");
  for (let grew = true; grew; ) {
    grew = false;
    for (const link of strong) {
      if (reached.has(link.from) === reached.has(link.to)) continue;
      reached.add(link.from).add(link.to);
      grew = true;
    }
  }
  return reached.has(to);
}

