import { nameTokens } from "@/lib/match/normalize";
import type { ChainLink, Difference } from "@/lib/types";

export interface Advice {
  kind: "spelling" | "unclear";
  title: string;
  text: string;
}

const SPELLING: Advice = {
  kind: "spelling",
  title: "This may be a spelling mistake",
  text: "Only one vowel is different, and another detail on the papers agrees. Brothers and sisters can share that detail, so check before you answer.",
};

const UNCLEAR: Advice = {
  kind: "unclear",
  title: "We cannot tell from these papers",
  text: "This difference could mean another person. Look at both papers before you answer.",
};

const VOWEL = /^[aeiou]$/;

/** True when the two names differ in exactly one letter, and it is a vowel swapped for a vowel. */
function oneVowelApart(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const changed: [string, string][] = [];
  for (const [index, word] of a.entries()) {
    if (word.length !== b[index].length) return false;
    for (let i = 0; i < word.length; i++) if (word[i] !== b[index][i]) changed.push([word[i], b[index][i]]);
  }
  return changed.length === 1 && changed[0].every((letter) => VOWEL.test(letter));
}

/**
 * Help for the family's answer, from written rules. It never decides: the family still has to.
 * Only for names the matcher was unsure about.
 */
export function nameAdvice({ paper, match }: Difference, chain: ChainLink[]): Advice | null {
  if (match.verdict !== "unsure") return null;
  const links = chain.filter((link) => link.from === paper || link.to === paper);
  const agrees =
    links.some((link) => link.strength === "strong" || link.strength === "weak") &&
    !links.some((link) => link.strength === "conflict");
  return agrees && oneVowelApart(nameTokens(match.a), nameTokens(match.b)) ? SPELLING : UNCLEAR;
}
