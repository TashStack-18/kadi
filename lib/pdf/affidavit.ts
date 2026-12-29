import { PDFDocument, StandardFonts, rgb, type PDFFont } from "pdf-lib";
import { includedPapers } from "@/lib/case/included";
import { PAPER_LABELS, type CaseInput, type CaseResult, type ChainLink } from "@/lib/types";

const DRAFT = "DRAFT: check with a notary or lawyer before signing";
const BLANK = "____________________";

/** The draft, one paragraph per item. Nothing about the signer is ever filled in. */
export function affidavitText(input: CaseInput, result: CaseResult): string[] {
  const papers = includedPapers(input, result);
  const kinds = papers.map((p) => p.kind);
  const name = papers.find((p) => p.kind === result.reference)?.fields.name ?? BLANK;
  const links = result.chain.filter((link) => kinds.includes(link.from) && kinds.includes(link.to));
  const describe = (link: ChainLink) => `${PAPER_LABELS[link.from]} and ${PAPER_LABELS[link.to]}: ${link.basis}`;
  const strong = links.filter((link) => link.strength === "strong");
  const weak = links.filter((link) => link.strength === "weak");

  let point = 0;
  const next = (text: string) => `${++point}. ${text}`;
  return [
    DRAFT,
    "Affidavit: one and the same person",
    `I, ${BLANK} (your full name), ${BLANK} (your relationship) of the late ${name}, living at ${BLANK}${BLANK} (your address), state:`,
    next(`The name of the late ${name} is written on the papers below as follows:`),
    ...papers.map((p) => `   - ${PAPER_LABELS[p.kind]}: ${p.fields.name}`),
    next("I knew this person. To my own knowledge, all these names belong to one and the same person."),
    ...(strong.length > 0 ? [next("These papers share the same number:"), ...strong.map((l) => `   - ${describe(l)}`)] : []),
    ...weak.map((l) => next(`Supporting detail, not proof. ${describe(l)}`)),
    next("I make this statement so that the bank or EPFO can consider the family's claim."),
    "What I have stated is true to my knowledge, and I have not hidden anything important.",
    `Place: ${BLANK}          Date: ${BLANK}`,
    `Signature: ${BLANK}`,
    "Signed before me (notary or other authorised person):",
    `${BLANK}${BLANK}`,
    "Before you sign: sign only if you know every statement is true. Ask the bank branch or EPFO office what wording it accepts, who should sign, and what stamp paper is needed. This draft is not legal advice.",
  ];
}

const PAGE = { width: 595, height: 842, margin: 64 };

function drawable(font: PDFFont, text: string): string {
  const known = new Set(font.getCharacterSet());
  // The built-in font has no Indian scripts, so leave a clear gap instead of a wrong letter.
  // It cannot draw tabs or wide spaces either, and those can be pasted into a name.
  return text.replace(/\s/gu, " ").replace(/\S+/gu, (word) =>
    [...word].every((letter) => known.has(letter.codePointAt(0)!)) ? word : "[write as on the paper]",
  );
}

function wrap(font: PDFFont, text: string, size: number, width: number): string[] {
  const indent = text.match(/^\s*/)![0];
  const lines: string[] = [];
  let line = indent;
  for (const word of text.trim().split(/ (?=\S)/)) {
    // A single very long word is cut so that it cannot run off the page.
    for (const piece of word.match(/.{1,60}/gu) ?? []) {
      const longer = line.trim() ? `${line} ${piece}` : `${indent}${piece}`;
      if (line.trim() && font.widthOfTextAtSize(longer, size) > width) {
        lines.push(line);
        line = `${indent}${piece}`;
      } else line = longer;
    }
  }
  return [...lines, line];
}

export async function affidavitPdf(input: CaseInput, result: CaseResult): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.setTitle("Draft affidavit: one and the same person");
  const regular = await pdf.embedFont(StandardFonts.TimesRoman);
  const bold = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const [warning, title, ...body] = affidavitText(input, result);
  const ink = rgb(0.06, 0.19, 0.16);
  const width = PAGE.width - PAGE.margin * 2;

  let page = pdf.addPage([PAGE.width, PAGE.height]);
  let y = 0;
  const startPage = () => {
    page.drawText(warning, { x: PAGE.margin, y: PAGE.height - 40, size: 11, font: bold, color: rgb(0.64, 0.07, 0.29) });
    y = PAGE.height - 84;
  };
  const write = (text: string, font: PDFFont, size: number, after: number) => {
    for (const line of wrap(font, drawable(font, text), size, width)) {
      if (y < PAGE.margin) {
        page = pdf.addPage([PAGE.width, PAGE.height]);
        startPage();
      }
      page.drawText(line, { x: PAGE.margin, y, size, font, color: ink });
      y -= size * 1.45;
    }
    y -= after;
  };

  startPage();
  write(title, bold, 19, 12);
  body.forEach((text, i) => write(text, regular, 12, text.startsWith("   -") && body[i + 1]?.startsWith("   -") ? 2 : 10));
  return pdf.save();
}
