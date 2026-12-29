export interface NamePart {
  text: string;
  differs: boolean;
}

const plain = (word: string) => word.replace(/\./g, "").toLowerCase();

/**
 * Splits a name so the screen can mark what differs from the reference.
 * This is only for the eye. It never decides whether two names match.
 */
export function nameParts(name: string, reference: string | null): NamePart[] {
  if (!reference) return [{ text: name, differs: false }];

  const others = reference.trim().split(/\s+/).map(plain);
  const pieces = name.split(/(\s+)/);
  const wordCount = pieces.filter((p) => p.trim()).length;
  const parts: NamePart[] = [];
  const add = (text: string, differs: boolean) => {
    const last = parts.at(-1);
    if (last && last.differs === differs) last.text += text;
    else if (text) parts.push({ text, differs });
  };

  let index = 0;
  for (const piece of pieces) {
    if (!piece.trim()) {
      add(piece, false);
      continue;
    }
    const other = wordCount === others.length ? others[index++] : others.find((o) => o === plain(piece));
    if (other === plain(piece)) add(piece, false);
    else if (other?.length === piece.length) {
      [...piece].forEach((letter, i) => add(letter, letter.toLowerCase() !== other[i]));
    } else add(piece, true);
  }
  return parts;
}
