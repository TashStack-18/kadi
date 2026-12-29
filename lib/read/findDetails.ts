import type { PaperFields, PaperKind } from "@/lib/types";
import { FIELDS, plainDigits, type Reading } from "./schema";

/** One word the text reader found, with its place on the photo. */
export interface Word {
  text: string;
  /** 0 to 100, from the text reader. */
  confidence: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/** Words that sit together: a label, a value, or both. */
type Cell = Word;

const SURE = 85;

const FATHER = /father'?s?(\s*\/?\s*husband'?s?)?\s+name|name\s+of\s+(the\s+)?father(\s*\/?\s*husband)?/i;
const ACCOUNT = /(account|a\/?c|alc)\.?\s*(number|no)\b\.?/i;
/** A bare "Name", but not "Name of mother" or "Father's Name". */
const BARE_NAME = /^\W*(\S{1,6}\s+){0,3}name\b(?!\s+of)/i;
const NAME: Record<PaperKind, RegExp[]> = {
  pan: [BARE_NAME],
  passbook: [/(customer|holder|depositor|account|a\/?c|alc)'?s?\s+name(\(s\))?/i, /name\s+of\s+(the\s+)?(account\s+|a\/?c\s+)?(holder|customer|depositor)s?/i, BARE_NAME],
  pf: [/(member|employee)'?s?\s+name/i, /name\s+of\s+(the\s+)?(member|employee)/i, BARE_NAME],
  death_certificate: [/name\s+of\s+(the\s+)?deceased(\s+person)?/i, /deceased'?s?\s+name/i, BARE_NAME],
};
/** Where a Hindi word ends. \b only knows English letters. */
const END = "(?![\\p{L}\\p{M}])";
const hindi = (words: string) => new RegExp(words + END, "u");
const FATHER_HINDI = hindi("पिता(\\s*[/|।]?\\s*पति)?\\s+का\\s+नाम");
const ACCOUNT_HINDI = new RegExp(`खाता\\s*(संख्या|सं|क्रमांक|क्र|नंबर|नम्बर)${END}\\.?`, "u");
const BARE_NAME_HINDI = hindi("^[^\\p{L}]*नाम");
const NAME_HINDI: Record<PaperKind, RegExp[]> = {
  pan: [BARE_NAME_HINDI],
  passbook: [hindi("(खाता\\s*धारक|खातेदार|ग्राहक|जमाकर्ता)(\\s+का)?\\s+नाम"), BARE_NAME_HINDI],
  pf: [hindi("(सदस्य|कर्मचारी)(\\s+का)?\\s+नाम"), BARE_NAME_HINDI],
  death_certificate: [hindi("(मृतका?|मृत\\s+व्यक्ति|दिवंगत)(\\s+(का|की|के))?\\s+नाम"), BARE_NAME_HINDI],
};
const SOMEONE_ELSE_HINDI = hindi("(पिता|माता|पति|पत्नी|नामिती|नामित|नामांकित|नॉमिनी|अभिभावक|संरक्षक|बैंक|शाखा|नियोक्ता|सूचनादाता)");
const LABEL_HINDI = hindi(
  "(^|[^\\p{L}\\p{M}])(नाम|पिता|माता|पति|पत्नी|नामिती|नॉमिनी|मृतक|मृतका|सदस्य|ग्राहक|खाताधारक|खाता|संख्या|शाखा|बैंक|जन्म|मृत्यु|तारीख|तिथि|दिनांक|स्थान|पता|लिंग|पुरुष|महिला|मोबाइल|पैन|यूएएन|भारत|सरकार|विभाग|हस्ताक्षर)",
);
const SOMEONE_ELSE = /father|mother|husband|wife|spouse|nominee|guardian|bank|branch|employer|establishment|informant/i;
const LABEL = /\b(name|date|sex|gender|place|address|number|no|nominee|branch|ifsc|cif|uan|pan|mobile|birth|account|department|govt|government|india|signature|deceased|father|mother|husband|member|customer|holder)\b/i;

function join(words: Word[]): Cell {
  return {
    text: words.map((w) => w.text).join(" "),
    confidence: Math.min(...words.map((w) => w.confidence)),
    x0: words[0].x0,
    x1: words[words.length - 1].x1,
    y0: Math.min(...words.map((w) => w.y0)),
    y1: Math.max(...words.map((w) => w.y1)),
  };
}

/** Splits a printed line where there is a wide gap, so table columns stay apart. */
function toCells(line: Word[]): Word[][] {
  const cells: Word[][] = [];
  for (const word of line) {
    const last = cells.at(-1)?.at(-1);
    if (last && word.x0 - last.x1 < 1.3 * (last.y1 - last.y0)) cells.at(-1)!.push(word);
    else cells.push([word]);
  }
  return cells;
}

const overlap = (a0: number, a1: number, b0: number, b1: number) => Math.min(a1, b1) - Math.max(a0, b0);

/** The value beside a label, or under it. */
function beside(label: Cell, cells: Cell[]): Cell[] {
  const height = label.y1 - label.y0;
  const right = cells
    .filter((c) => c.x0 >= label.x1 && overlap(c.y0, c.y1, label.y0, label.y1) > 0.3 * height)
    .sort((a, b) => a.x0 - b.x0);
  const below = cells
    .filter((c) => c.y0 > label.y0 + 0.5 * height && c.y0 - label.y1 < 2.5 * height && Math.abs(c.x0 - label.x0) < 3 * height)
    .sort((a, b) => a.y0 - b.y0);
  return [right[0], below[0]].filter(Boolean);
}

type Found = { value: string; sure: boolean };

const LATIN = /\p{Script=Latin}/u;
const DEVANAGARI = /\p{Script=Devanagari}/u;

/**
 * Some papers print a name in both scripts: "राजेश राव / RAJESH RAO". We keep the English one,
 * which most other papers use. Mixed letters in one name are a misreading, so they are dropped.
 */
function oneScript<T extends { text: string }>(words: T[]): T[] {
  const text = (part: T[]) => part.map((w) => w.text).join("");
  if (!LATIN.test(text(words)) || !DEVANAGARI.test(text(words))) return words;
  const parts: T[][] = [[]];
  for (const word of words) {
    if (/^[/|।]+$/.test(word.text)) parts.push([]);
    else parts.at(-1)!.push(word);
  }
  const only = (script: RegExp, other: RegExp) => parts.find((p) => script.test(text(p)) && !other.test(text(p)));
  return only(LATIN, DEVANAGARI) ?? only(DEVANAGARI, LATIN) ?? [];
}

function asName(words: { text: string; confidence: number }[]): Found | null {
  const kept = oneScript(words)
    .map((w) => ({ ...w, text: w.text.replace(/^[^\p{L}]+|[^\p{L}\p{M}.]+$/gu, "") }))
    .filter((w) => /\p{L}/u.test(w.text));
  const value = kept.map((w) => w.text).join(" ");
  if (value.replace(/[^\p{L}\p{M}]/gu, "").length < 3 || /\p{Nd}/u.test(value)) return null;
  if (LABEL.test(value) || LABEL_HINDI.test(value)) return null;
  return { value, sure: kept.every((w) => w.confidence >= SURE) };
}

function asAccount(words: { text: string; confidence: number }[]): Found | null {
  const digits = words.map((w) => ({ ...w, text: plainDigits(w.text) })).filter((w) => /\d/.test(w.text));
  const value = digits.map((w) => w.text.replace(/\D/g, "")).join("");
  // Letters inside a number are misread digits, so do not offer a number with holes in it.
  if (value.length < 6 || value.length > 18 || digits.some((w) => /[\p{L}\p{M}]/u.test(w.text))) return null;
  return { value, sure: digits.every((w) => w.confidence >= SURE) };
}

function findLabelled(cells: Word[][], labels: RegExp[], read: typeof asName, skip?: RegExp): Found | null {
  const joined = cells.map(join);
  for (const label of labels) {
    for (const [index, cell] of joined.entries()) {
      const match = label.exec(cell.text);
      if (!match || skip?.test(cell.text.slice(0, match.index + match[0].length))) continue;
      const after = cell.text.slice(match.index + match[0].length);
      const same = cells[index].slice(cells[index].length - after.split(" ").filter(Boolean).length);
      const inside = after.trim() ? read(same) : null;
      if (inside) return inside;
      for (const next of beside(cell, joined)) {
        const found = read(cells[joined.indexOf(next)]);
        if (found) return found;
      }
    }
  }
  return null;
}

const DIGIT_FOR: Record<string, string> = { O: "0", I: "1", L: "1", S: "5", B: "8", Z: "2" };
const LETTER_FOR: Record<string, string> = { 0: "O", 1: "I", 5: "S", 8: "B", 2: "Z" };

/** A PAN is always five letters, four digits and a letter, so a zero read as O can be put right. */
function findPan(words: Word[]): Found | null {
  for (const word of words) {
    const raw = word.text.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (raw.length !== 10 || !/\d/.test(raw)) continue;
    const value = [...raw].map((c, i) => (i > 4 && i < 9 ? (DIGIT_FOR[c] ?? c) : (LETTER_FOR[c] ?? c))).join("");
    if (/^[A-Z]{5}\d{4}[A-Z]$/.test(value)) return { value, sure: value === raw && word.confidence >= SURE };
  }
  return null;
}

/** Older PAN cards print the name and the father's name with no labels, above the date of birth. */
function unlabelledPan(cells: Word[][]): (Found | null)[] {
  const date = cells.findIndex((c) => /\d{2}\/\d{2}\/\d{4}/.test(join(c).text));
  const names = cells.slice(0, Math.max(date, 0)).map(asName).filter((f) => f !== null);
  // With any other count we cannot tell whose name is whose.
  return names.length === 2 ? names : [null, null];
}

/** Picks out the details we need from the words on one paper. Never corrects a spelling. */
export function findDetails(kind: PaperKind, lines: Word[][]): Reading {
  const cells = lines.filter((l) => l.length > 0).flatMap(toCells);
  const found: Partial<Record<keyof PaperFields, Found | null>> = {
    name: findLabelled(cells, NAME[kind], asName, SOMEONE_ELSE) ?? findLabelled(cells, NAME_HINDI[kind], asName, SOMEONE_ELSE_HINDI),
    fatherName: findLabelled(cells, [FATHER, FATHER_HINDI], asName, /mother|माता/i),
    accountNumber: findLabelled(cells, [ACCOUNT, ACCOUNT_HINDI], asAccount),
    pan: findPan(lines.flat()),
  };
  if (kind === "pan" && !found.name && !found.fatherName) [found.name, found.fatherName] = unlabelledPan(cells);

  const reading: Reading = { unclear: [] };
  for (const field of FIELDS[kind]) {
    reading[field] = found[field]?.value ?? null;
    if (found[field] && !found[field].sure) reading.unclear.push(field);
  }
  return reading;
}

/** True when a second look, this time for Hindi too, could help. Few papers print a PAN in Hindi. */
export function needsHindi(kind: PaperKind, reading: Reading): boolean {
  return FIELDS[kind].some((field) => field !== "pan" && (!reading[field] || reading.unclear.includes(field)));
}

/** Keeps what was read for certain in English, and takes the rest from the second look where it found something. */
export function fillIn(kind: PaperKind, english: Reading, both: Reading): Reading {
  const reading = agree(kind, both, english);
  for (const field of FIELDS[kind]) {
    if (!english[field] || english.unclear.includes(field)) continue;
    reading[field] = english[field];
    reading.unclear = reading.unclear.filter((name) => name !== field);
  }
  return reading;
}

/** Joins two readings of one photo. Where they disagree, the family is asked to check. */
export function agree(kind: PaperKind, first: Reading, second: Reading): Reading {
  const reading: Reading = { unclear: [] };
  for (const field of FIELDS[kind]) {
    const [a, b] = [first[field] ?? null, second[field] ?? null];
    const sure = [a !== null && !first.unclear.includes(field), b !== null && !second.unclear.includes(field)];
    reading[field] = sure[1] && !sure[0] ? b : (a ?? b);
    if ((a ?? b) !== null && (a !== b || !sure[0] || !sure[1])) reading.unclear.push(field);
  }
  return reading;
}
