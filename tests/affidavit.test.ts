import { PDFDocument } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { analyseCase } from "@/lib/case/analyse";
import { affidavitPdf, affidavitText } from "@/lib/pdf/affidavit";
import { raoCase, raoPapers } from "@/lib/sample/rao";
import { raoAnsweredCase } from "@/lib/sample/rao-result";
import type { CaseInput } from "@/lib/types";

const text = (input: CaseInput) => affidavitText(input, analyseCase(input)).join("\n");

describe("affidavitText", () => {
  it("lists every spelling with its paper, and the evidence", () => {
    const draft = text(raoAnsweredCase);
    for (const line of ["PAN card: Rajesh Kumar Rao", "Bank passbook: R. K. Rao", "PF record: Rajesh K Rao", "Death certificate: Rajash Kumar Rao"]) {
      expect(draft).toContain(line);
    }
    expect(draft).toContain("Same account number (ending 4821)");
    expect(draft).toContain("Same PAN (ending 000Z)");
    expect(draft).toContain("DRAFT: check with a notary or lawyer before signing");
  });

  it("calls the father's name supporting detail, not proof", () => {
    const line = text(raoAnsweredCase).split("\n").find((l) => l.includes("father's name"))!;
    expect(line).toMatch(/supporting detail, not proof/i);
  });

  it("leaves out papers that are unanswered or ruled out", () => {
    expect(text(raoCase)).not.toContain("Rajash");
    expect(text({ ...raoCase, answers: { death_certificate: "different_person" } })).not.toContain("Rajash");
  });

  it("masks numbers and leaves the signer blank", () => {
    const draft = text(raoAnsweredCase);
    expect(draft).not.toMatch(/ZZZXR0000Z|000000004821|000000007719/);
    expect(draft).toMatch(/I, _+ \(your full name\)/);
    expect(draft).not.toContain("Sunita");
  });
});

describe("affidavitPdf", () => {
  it("makes a readable PDF, even with letters the font cannot draw", async () => {
    const papers = raoPapers.map((p) => ({ ...p, fields: { ...p.fields, name: p.kind === "pan" ? "राजेश राव" : p.fields.name } }));
    for (const input of [raoAnsweredCase, { ...raoAnsweredCase, papers }]) {
      const pdf = await PDFDocument.load(await affidavitPdf(input, analyseCase(input)));
      expect(pdf.getPageCount()).toBeGreaterThan(0);
    }
  });

  it.each(["\t", "\n", "\u2003", "\u200b"])("survives an unusual space pasted into a name (%j)", async (space) => {
    const papers = raoPapers.map((p) => (p.kind === "passbook" ? { ...p, fields: { ...p.fields, name: `R. K.${space}Rao` } } : p));
    const input = { ...raoAnsweredCase, papers, answers: { ...raoAnsweredCase.answers, passbook: "same_person" as const } };
    await expect(affidavitPdf(input, analyseCase(input))).resolves.toBeInstanceOf(Uint8Array);
  });
});

describe("the Hindi affidavit", () => {
  const papers = raoPapers.map((p) => ({
    ...p,
    fields: {
      ...p.fields,
      name: { pan: "राजेश कुमार राव", passbook: "राजेश कुमार राव", pf: "राजेश कुमार राव", death_certificate: "राजश कुमार राव" }[p.kind],
      fatherName: p.fields.fatherName && "वेंकटेश राव",
    },
  }));
  const input: CaseInput = { ...raoAnsweredCase, papers };
  const draft = affidavitText(input, analyseCase(input), "hi").join("\n");

  it("is written in Hindi, with the names as they are on the papers", () => {
    expect(draft).toContain("राजश कुमार राव");
    expect(draft).toContain("एक ही PAN (आख़िर में 000Z)");
    expect([...new Set(draft.match(/[A-Za-z]+/g))].sort()).toEqual(["EPFO", "PAN", "PF", "Z"]);
  });

  it("has the same parts as the English one, masks numbers and leaves the signer blank", () => {
    expect(draft.split("\n")).toHaveLength(affidavitText(input, analyseCase(input)).length);
    expect(draft).not.toMatch(/ZZZXR0000Z|000000004821|000000007719|Sunita/);
    expect(draft).toMatch(/मैं, _+ \(आपका पूरा नाम\)/);
    expect(draft).toContain("मसौदा");
  });
});
