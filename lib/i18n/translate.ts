import { hi } from "./hi";

export type Lang = "en" | "hi";
export type T = (english: string, ...values: (string | number)[]) => string;

const fill = (text: string, values: (string | number)[]) =>
  text.replace(/\{(\d)\}/g, (_, index) => String(values[Number(index)] ?? ""));

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Sentences that the logic builds around a name or a number, such as "Same PAN (ending {0})". */
const patterns = Object.entries(hi)
  .filter(([english]) => english.includes("{0}") && english !== "{0}.")
  .map(([english, hindi]) => {
    const source = english
      .split(/\{\d\}/)
      .map(escape)
      .join("(.+?)");
    return [new RegExp(`^${source}$`, "s"), hindi] as const;
  });

/** Papers and joining words inside such a sentence. Names stay as they are on the paper. */
const inner = (value: string) =>
  hi[value] ??
  value
    .replace(/' and '/g, "' और '")
    .replace(/' for '/g, "' का मतलब '")
    .split(" and the ")
    .map((part) => hi[part] ?? part)
    .join(" और ");

/** The Hindi for an English sentence, or null when there is none. The English text is the key. */
export function inHindi(english: string): string | null {
  if (hi[english]) return hi[english];
  // The matcher may add one of these to the end of its reason.
  const tail = english.match(/^(.+\.) (The other words? match(?:es)?\.)$/s);
  if (tail) {
    const first = inHindi(tail[1]);
    return first && `${first} ${hi[tail[2]]}`;
  }
  for (const [pattern, hindi] of patterns) {
    const found = english.match(pattern);
    if (found) return fill(hindi, found.slice(1).map(inner));
  }
  return null;
}

export const translator =
  (lang: Lang): T =>
  (english, ...values) =>
    fill((lang === "hi" && inHindi(english)) || english, values);

/** The same page in the given language. */
export const pathIn = (lang: Lang, path: string) => (lang === "hi" ? `/hi${path === "/" ? "" : path}` : path);

export const withoutLang = (path: string) => path.replace(/^\/hi(?=\/|$)/, "") || "/";
