import type { NameMatch, NameVerdict } from "@/lib/types";
import { nameWords, type Word } from "./normalize";
import { editDistance, jaroWinkler, soundKey } from "./similarity";

/** Words often added to or dropped from a name in India. */
const COMMON_EXTRAS = new Set(["devi", "kumar", "kumari", "bai", "bhai", "ben", "lal", "singh", "kaur"]);

/**
 * Spellings accepted as one name. Add a group only when nobody would read
 * the two as different people. Everything else that is close is "unsure".
 */
const SPELLINGS = [
  ["laxmi", "lakshmi"],
  ["mohammed", "mohammad", "muhammad", "mohamed"],
  ["agarwal", "aggarwal", "agrawal"],
  [
    "chaudhary", "chaudhari", "chaudhuri", "chaudhry", "chaudhri", "chaudri",
    "choudhary", "choudhury", "choudhuri", "choudhry", "choudary",
    "chowdhury", "chowdhary", "chowdhuri", "chowdhry", "chowdary",
  ],
  ["banerjee", "banerji"],
  ["mukherjee", "mukherji"],
  ["srinivas", "shrinivas", "sreenivas"],
  ["saraswati", "saraswathi"],
  ["parvati", "parvathi"],
  ["geeta", "gita", "geetha"],
  ["sunita", "suneeta", "sunitha"],
  ["lalita", "lalitha"],
  ["deepak", "dipak"],
  ["pooja", "puja"],
  ["shankar", "sankar"],
  ["reddy", "reddi"],
  ["iyer", "aiyar"],
];

/** Dearer than "unsure", so two weak guesses never beat one honest "different". */
const SWAPPED_EXTRA_COST = 60;
const MAX_WORDS = 8;

type Level = Exclude<NameVerdict, "added_word">;
interface Pair {
  a: Word;
  b: Word;
  level: Level;
  score: number;
  cost: number;
  /** Position of each word in its own name. */
  at: [number, number];
}

const COST: Record<NameVerdict, number> = {
  same: 0,
  initials: 1,
  added_word: 2,
  spelling_variant: 3,
  unsure: 10,
  different: 100,
};

/** Latin letters are 0. Each Indian script has its own block of 128 characters. */
const script = (word: Word) => {
  const code = word.key.codePointAt(0)!;
  return code < 0x250 ? 0 : code >> 7;
};

function compareWords(a: Word, b: Word): Pick<Pair, "level" | "score" | "cost"> {
  // A closer spelling breaks ties between equal levels.
  const as = (level: Level, score: number, cost = COST[level]) => ({ level, score, cost: cost + 1 - score });
  if (a.key === b.key) return as("same", 1);
  // We cannot read across scripts, so the family decides. "Different" would rule the paper out.
  if (script(a) !== script(b)) return as("unsure", 0);
  const [short, long] = a.key.length <= b.key.length ? [a.key, b.key] : [b.key, a.key];
  if (short.length === 1) {
    return long.startsWith(short) ? as("initials", 0.9) : as("different", 0);
  }
  if (SPELLINGS.some((group) => group.includes(a.key) && group.includes(b.key))) {
    return as("spelling_variant", 0.95);
  }
  const score = jaroWinkler(a.key, b.key);
  const sound = soundKey(a.key);
  const close =
    score >= 0.85 || editDistance(a.key, b.key) <= 1 || (sound.length > 1 && sound === soundKey(b.key));
  // "Devi" on one paper and a surname on the other is common, so ask rather than rule it out.
  if (!close && (COMMON_EXTRAS.has(a.key) || COMMON_EXTRAS.has(b.key))) return as("unsure", score, SWAPPED_EXTRA_COST);
  return as(close ? "unsure" : "different", score);
}

/** Pairs every word of the shorter name with its best partner, in any order. */
function lineUp(shorter: Word[], longer: Word[]): Pair[] {
  const memo = new Map<string, { cost: number; pairs: Pair[] }>();
  const best = (index: number, used: number): { cost: number; pairs: Pair[] } => {
    if (index === shorter.length) return { cost: 0, pairs: [] };
    const id = `${index}:${used}`;
    const known = memo.get(id);
    if (known) return known;
    let result = { cost: Infinity, pairs: [] as Pair[] };
    longer.forEach((word, position) => {
      if (used & (1 << position)) return;
      const compared = compareWords(shorter[index], word);
      const rest = best(index + 1, used | (1 << position));
      // Written order breaks any tie that is left.
      const cost = compared.cost + Math.abs(index - position) * 0.001 + rest.cost;
      if (cost < result.cost) {
        result = { cost, pairs: [{ a: shorter[index], b: word, ...compared, at: [index, position] }, ...rest.pairs] };
      }
    });
    memo.set(id, result);
    return result;
  };
  return best(0, 0).pairs;
}

const quote = (word: Word) => `'${word.text}'`;
const list = (items: string[]) =>
  items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;

function rest(count: number): string {
  if (count === 0) return "";
  return count === 1 ? " The other word matches." : " The other words match.";
}

export function matchNames(a: string | null, b: string | null): NameMatch {
  const names = { a: a ?? "", b: b ?? "" };
  const wordsA = nameWords(names.a);
  const wordsB = nameWords(names.b);
  const result = (verdict: NameVerdict, score: number, reason: string): NameMatch => ({
    ...names,
    verdict,
    score: Math.round(Math.min(Math.max(score, 0), 1) * 100) / 100,
    reason,
  });

  if (wordsA.length === 0 || wordsB.length === 0) return result("unsure", 0, "We could not read a name on one of the papers.");
  if (wordsA.length > MAX_WORDS || wordsB.length > MAX_WORDS) {
    return result("unsure", 0, "One of these names is too long for us to compare.");
  }

  const flipped = wordsA.length > wordsB.length;
  const [shorter, longer] = flipped ? [wordsB, wordsA] : [wordsA, wordsB];
  const pairs = lineUp(shorter, longer);
  const paired = new Set(pairs.map((pair) => pair.b));
  const extras = longer.filter((word) => !paired.has(word));
  const oddExtras = extras.filter((word) => !COMMON_EXTRAS.has(word.key));
  const score = pairs.reduce((sum, pair) => sum + pair.score, 0) / pairs.length - extras.length * 0.05;

  const of = (level: Level) => pairs.filter((pair) => pair.level === level);
  const same = of("same").length;
  const words = (pair: Pair) => (flipped ? [pair.b, pair.a] : [pair.a, pair.b]);
  const both = (pair: Pair) => words(pair).map(quote).join(" and ");

  const different = of("different");
  if (different.length > 0) {
    return result("different", score, `${both(different[0])} are different names.`);
  }

  const unsure = of("unsure");
  if (unsure.length > 0) {
    const pair = unsure[0];
    if (script(pair.a) !== script(pair.b)) {
      return result("unsure", score, `${both(pair)} are written in different scripts, so we cannot compare them.`);
    }
    const oneLetter = editDistance(pair.a.key, pair.b.key) === 1;
    return result(
      "unsure",
      score,
      `${both(pair)} ${oneLetter ? "differ by one letter" : "are not the same"}. That could be ${
        oneLetter ? "a typing mistake" : "one person's name written two ways"
      } or another person.`,
    );
  }
  if (oddExtras.length > 0) {
    return result(
      "unsure",
      score,
      `${list(oddExtras.map(quote))} ${oddExtras.length === 1 ? "is" : "are"} on only one paper. That could be a longer form of the name or another person.`,
    );
  }

  const initials = of("initials");
  const inOrder = initials.every((pair, i) => i === 0 || pair.at[1] > initials[i - 1].at[1]);
  if (!inOrder) return result("unsure", score, "The initials are in a different order from the full name.");

  const variants = of("spelling_variant");
  if (variants.length > 0) {
    return result("spelling_variant", score, `${both(variants[0])} are two common spellings of one name.${rest(same)}`);
  }
  if (extras.length > 0) {
    return result(
      "added_word",
      score,
      `${list(extras.map(quote))} ${extras.length === 1 ? "is" : "are"} on only one paper. This word is often added or left out.`,
    );
  }
  if (initials.length > 0) {
    const parts = initials.map((pair, i) => {
      const [short, long] = pair.a.key.length === 1 ? [pair.a, pair.b] : [pair.b, pair.a];
      return `${quote(short)}${i === 0 ? " can stand" : ""} for ${quote(long)}`;
    });
    return result("initials", score, `${list(parts)}.${rest(same)}`);
  }
  return result("same", 1, "The names are the same.");
}
