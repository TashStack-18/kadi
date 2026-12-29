import { PDFDocument } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/affidavit/route";
import { analyseCase } from "@/lib/case/analyse";
import { affidavitPdf, affidavitText } from "@/lib/pdf/affidavit";
import { raoCase, raoPapers } from "@/lib/sample/rao";
import { raoAnsweredCase } from "@/lib/sample/rao-result";
import type { CaseInput } from "@/lib/types";

const text = (input: CaseInput) => affidavitText(input, analyseCase(input)).join("\n");
const post = (body: unknown) =>
  POST(new Request("http://localhost/api/affidavit", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) }));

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

describe("POST /api/affidavit", () => {
  it("returns a private PDF download", async () => {
    const response = await post(raoAnsweredCase);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("application/pdf");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(Buffer.from(await response.arrayBuffer()).subarray(0, 5).toString()).toBe("%PDF-");
  });

  it("refuses bad input and a case with nothing to state", async () => {
    expect((await post("not json")).status).toBe(400);
    expect((await post({ papers: "x" })).status).toBe(400);
    expect((await post({ ...raoAnsweredCase, papers: [raoPapers[0], raoPapers[0]] })).status).toBe(400);
    expect((await post({ ...raoAnsweredCase, papers: [raoPapers[0]] })).status).toBe(422);
  });
});
