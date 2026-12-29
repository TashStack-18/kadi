export interface Word {
  /** For comparing: lower case, no accents or punctuation. */
  key: string;
  /** For showing to the family, as written on the paper. */
  text: string;
}

const TITLES = new Set(["shri", "sri", "shree", "smt", "mr", "mrs", "ms", "late", "dr", "श्री", "श्रीमती", "सुश्री", "स्व", "स्वर्गीय", "डॉ"]);

const toKey = (text: string) =>
  text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function nameWords(name: string): Word[] {
  const words = name
    .replace(/['’`]/g, "")
    .split(/[^\p{L}\p{M}]+/u)
    .filter(Boolean)
    // "RK" is two initials written together. Real short words have a vowel.
    .flatMap((text) => (/^[B-DF-HJ-NP-TV-Z]{2,3}$/.test(text) && !TITLES.has(toKey(text)) ? [...text] : [text]))
    .map((text) => ({ key: toKey(text), text }));
  const start = words.findIndex((word) => !TITLES.has(word.key));
  return start === -1 ? [] : words.slice(start);
}

export function nameTokens(name: string): string[] {
  return nameWords(name).map((word) => word.key);
}
