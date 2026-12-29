import { PDFDocument, StandardFonts, rgb, type PDFFont } from "pdf-lib";
import { includedPapers } from "@/lib/case/included";
import { translator, type Lang } from "@/lib/i18n/translate";
import { PAPER_LABELS, type CaseInput, type CaseResult, type ChainLink } from "@/lib/types";

const DRAFT = "DRAFT: check with a notary or lawyer before signing";
const BLANK = "____________________";

/** The fixed sentences of the draft, in both languages. */
const WORDS = {
  en: {
    draft: DRAFT,
    title: "Affidavit: one and the same person",
    opening: (name: string) =>
      `I, ${BLANK} (your full name), ${BLANK} (your relationship) of the late ${name}, living at ${BLANK}${BLANK} (your address), state:`,
    written: (name: string) => `The name of the late ${name} is written on the papers below as follows:`,
    knew: "I knew this person. To my own knowledge, all these names belong to one and the same person.",
    share: "These papers share the same number:",
    supporting: "Supporting detail, not proof.",
    purpose: "I make this statement so that the bank or EPFO can consider the family's claim.",
    truth: "What I have stated is true to my knowledge, and I have not hidden anything important.",
    place: `Place: ${BLANK}          Date: ${BLANK}`,
    signature: `Signature: ${BLANK}`,
    witness: "Signed before me (notary or other authorised person):",
    before:
      "Before you sign: sign only if you know every statement is true. Ask the bank branch or EPFO office what wording it accepts, who should sign, and what stamp paper is needed. This draft is not legal advice.",
  },
  hi: {
    draft: "मसौदा: दस्तख़त करने से पहले नोटरी या वकील से जाँच करवाएँ",
    title: "हलफ़नामा: सभी नाम एक ही व्यक्ति के हैं",
    opening: (name: string) =>
      `मैं, ${BLANK} (आपका पूरा नाम), स्वर्गीय ${name} का/की ${BLANK} (आपका रिश्ता), निवासी ${BLANK}${BLANK} (आपका पता), यह बयान करता/करती हूँ:`,
    written: (name: string) => `स्वर्गीय ${name} का नाम नीचे दिए कागज़ों पर इस तरह लिखा है:`,
    knew: "मैं इस व्यक्ति को जानता/जानती था/थी। मेरी अपनी जानकारी के अनुसार ये सभी नाम एक ही व्यक्ति के हैं।",
    share: "इन कागज़ों पर एक ही नंबर है:",
    supporting: "यह सहायक जानकारी है, सबूत नहीं।",
    purpose: "मैं यह बयान इसलिए देता/देती हूँ ताकि बैंक या EPFO परिवार के दावे पर विचार कर सके।",
    truth: "ऊपर लिखी बातें मेरी जानकारी में सही हैं, और मैंने कोई ज़रूरी बात नहीं छिपाई है।",
    place: `स्थान: ${BLANK}          तारीख: ${BLANK}`,
    signature: `दस्तख़त: ${BLANK}`,
    witness: "मेरे सामने दस्तख़त किए गए (नोटरी या कोई और अधिकृत व्यक्ति):",
    before:
      "दस्तख़त करने से पहले: तभी दस्तख़त करें जब आपको पता हो कि हर बात सच है। बैंक शाखा या EPFO दफ़्तर से पूछें कि वे कौन-से शब्द मानते हैं, दस्तख़त कौन करे और कौन-सा स्टाम्प पेपर चाहिए। यह मसौदा कानूनी सलाह नहीं है।",
  },
};

/** The draft, one paragraph per item. Nothing about the signer is ever filled in. */
export function affidavitText(input: CaseInput, result: CaseResult, lang: Lang = "en"): string[] {
  const w = WORDS[lang];
  const t = translator(lang);
  const papers = includedPapers(input, result);
  const kinds = papers.map((p) => p.kind);
  const name = papers.find((p) => p.kind === result.reference)?.fields.name ?? BLANK;
  const links = result.chain.filter((link) => kinds.includes(link.from) && kinds.includes(link.to));
  const describe = (link: ChainLink) =>
    lang === "en"
      ? `${PAPER_LABELS[link.from]} and ${PAPER_LABELS[link.to]}: ${link.basis}`
      : `${t(PAPER_LABELS[link.from])} और ${t(PAPER_LABELS[link.to])}: ${t(link.basis)}`;
  const strong = links.filter((link) => link.strength === "strong");
  const weak = links.filter((link) => link.strength === "weak");

  let point = 0;
  const next = (text: string) => `${++point}. ${text}`;
  return [
    w.draft,
    w.title,
    w.opening(name),
    next(w.written(name)),
    ...papers.map((p) => `   - ${t(PAPER_LABELS[p.kind])}: ${p.fields.name}`),
    next(w.knew),
    ...(strong.length > 0 ? [next(w.share), ...strong.map((l) => `   - ${describe(l)}`)] : []),
    ...weak.map((l) => next(`${w.supporting} ${describe(l)}`)),
    next(w.purpose),
    w.truth,
    w.place,
    w.signature,
    w.witness,
    `${BLANK}${BLANK}`,
    w.before,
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

/**
 * The built-in PDF fonts have no Hindi, and placing Devanagari letter by letter breaks its vowel
 * signs. So the browser, which shapes Hindi correctly, draws each page and the PDF holds pictures.
 */
async function hindiPdf(input: CaseInput, result: CaseResult): Promise<Uint8Array> {
  const scale = 2.5;
  const family =
    getComputedStyle(document.documentElement).getPropertyValue("--font-anek").trim() || "sans-serif";
  await Promise.all([400, 700].map((weight) => document.fonts.load(`${weight} 24px ${family}`, "हलफ़नामा")));

  const [warning, title, ...body] = affidavitText(input, result, "hi");
  const width = PAGE.width - PAGE.margin * 2;
  const pages: HTMLCanvasElement[] = [];
  let context!: CanvasRenderingContext2D;
  let y = 0;
  const startPage = () => {
    const canvas = document.createElement("canvas");
    canvas.width = PAGE.width * scale;
    canvas.height = PAGE.height * scale;
    context = canvas.getContext("2d")!;
    context.scale(scale, scale);
    context.fillStyle = "#fff";
    context.fillRect(0, 0, PAGE.width, PAGE.height);
    context.fillStyle = "#a3124a";
    context.font = `700 11px ${family}`;
    context.fillText(warning, PAGE.margin, 40);
    pages.push(canvas);
    y = 84;
  };
  const write = (text: string, weight: number, size: number, after: number) => {
    context.font = `${weight} ${size}px ${family}`;
    const indent = text.startsWith("   ") ? 14 : 0;
    const lines: string[] = [];
    let line = "";
    for (const word of text.trim().split(/\s+/)) {
      const longer = line ? `${line} ${word}` : word;
      if (line && context.measureText(longer).width > width - indent) {
        lines.push(line);
        line = word;
      } else line = longer;
    }
    for (const each of [...lines, line]) {
      if (y > PAGE.height - PAGE.margin) startPage();
      context.fillStyle = "#10302a";
      context.font = `${weight} ${size}px ${family}`;
      // A very long word is squeezed so that it cannot run off the page.
      context.fillText(each, PAGE.margin + indent, y, width - indent);
      y += size * 1.6;
    }
    y += after;
  };

  startPage();
  write(title, 700, 19, 12);
  body.forEach((text, i) => write(text, 400, 12, text.startsWith("   -") && body[i + 1]?.startsWith("   -") ? 2 : 10));

  const pdf = await PDFDocument.create();
  pdf.setTitle("हलफ़नामे का मसौदा");
  for (const canvas of pages) {
    const image = await pdf.embedPng(canvas.toDataURL("image/png"));
    pdf.addPage([PAGE.width, PAGE.height]).drawImage(image, { x: 0, y: 0, width: PAGE.width, height: PAGE.height });
  }
  return pdf.save();
}

export async function affidavitPdf(input: CaseInput, result: CaseResult, lang: Lang = "en"): Promise<Uint8Array> {
  if (lang === "hi") return hindiPdf(input, result);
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
