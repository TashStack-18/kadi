import { describe, expect, it } from "vitest";
import { analyseCase } from "@/lib/case/analyse";
import { getRule } from "@/lib/rules/rules";
import { raoCase, raoPapers } from "@/lib/sample/rao";
import { raoAnsweredCase, raoResult } from "@/lib/sample/rao-result";
import type { CaseInput, CaseResult, Paper, PaperFields, PaperKind } from "@/lib/types";

const withFields = (kind: PaperKind, fields: Partial<PaperFields>, papers = raoPapers): Paper[] =>
  papers.map((p) => (p.kind === kind ? { ...p, fields: { ...p.fields, ...fields } } : p));
const without = (...kinds: PaperKind[]) => raoPapers.filter((p) => !kinds.includes(p.kind));
const run = (change: Partial<CaseInput> = {}) => analyseCase({ ...raoAnsweredCase, ...change });
const fixed = (result: CaseResult) => result.fixes.map((f) => f.paper);

describe("the Rao family", () => {
  it("asks about Rajash first, and does not say to file yet", () => {
    const result = analyseCase(raoCase);
    expect(result.questions).toEqual(["death_certificate"]);
    expect(fixed(result)).toEqual(["pf", "passbook"]);
  });

  it("gives the agreed result once the family answers", () => {
    const plain = (result: CaseResult) => ({
      ...result,
      differences: result.differences.map(({ match, ...rest }) => ({ ...rest, a: match.a, b: match.b, verdict: match.verdict })),
    });
    expect(plain(analyseCase(raoAnsweredCase))).toEqual(plain(raoResult));
  });
});

describe("what happens to each paper", () => {
  it("same name: no difference and no fix", () => {
    const result = run({ papers: withFields("pf", { name: "RAJESH KUMAR RAO" }) });
    expect(result.differences.map((d) => d.paper)).not.toContain("pf");
    expect(fixed(result)).not.toContain("pf");
  });

  it("initials without a strong path: asks", () => {
    const result = run({ papers: without("pf") });
    expect(result.questions).toEqual(["passbook"]);
  });

  it("initials of another person with no shared number: asks", () => {
    const papers = withFields("pan", { name: "Ramesh Krishna Rao" }, raoPapers.filter((p) => ["pan", "passbook"].includes(p.kind)));
    expect(run({ papers, answers: {} })).toMatchObject({ questions: ["passbook"], fixes: [] });
  });

  it("unsure with a strong path: still asks", () => {
    expect(run({ papers: withFields("pf", { name: "Rajash Kumar Rao" }) }).questions).toEqual(["pf"]);
  });

  it("different with a strong path: asks, then follows the answer", () => {
    const papers = withFields("pf", { name: "Anil Mehta" });
    expect(run({ papers }).questions).toEqual(["pf"]);
    expect(fixed(run({ papers, answers: { ...raoAnsweredCase.answers, pf: "same_person" } }))).toContain("pf");
  });

  it("different without one: excluded, and 'same person' does not override it", () => {
    const papers = withFields("death_certificate", { name: "Anil Mehta" });
    const result = run({ papers, answers: { death_certificate: "same_person" } });
    expect(result.excluded).toEqual(["death_certificate"]);
    expect(fixed(result)).toEqual(["pf", "passbook"]);
  });

  it("conflict: stays a question whatever the family says", () => {
    const papers = withFields("death_certificate", { fatherName: "Suresh Mehta" });
    for (const answer of ["same_person", "different_person", "not_sure"] as const) {
      expect(run({ papers, answers: { death_certificate: answer } }).questions).toContain("death_certificate");
    }
  });

  it("conflict on a paper with the very same name: still a question", () => {
    const papers = withFields("pf", { name: "Rajesh Kumar Rao", pan: "ZZZXR0001Z" });
    expect(run({ papers }).questions).toContain("pf");
  });

  it("someone else: excluded with no fix. not sure: still a question", () => {
    expect(run({ answers: { death_certificate: "different_person" } }).excluded).toEqual(["death_certificate"]);
    expect(run({ answers: { death_certificate: "not_sure" } }).questions).toEqual(["death_certificate"]);
  });
});

describe("filing the claims", () => {
  const last = (result: CaseResult) => result.fixes.at(-1)!;

  it("waits while anything is unanswered or the certificate is ruled out", () => {
    for (const answer of ["not_sure", "different_person"] as const) {
      expect(fixed(run({ answers: { death_certificate: answer } }))).not.toContain(null);
    }
  });

  it("chooses the nominee rule from what the family knows", () => {
    const bank = (bankHasNominee: boolean | null) => last(run({ bankHasNominee })).ruleIds.filter((id) => id.includes("nominee"));
    expect(bank(true)).toEqual(["bank-nominee"]);
    expect(bank(false)).toEqual(["bank-no-nominee"]);
    expect(bank(null)).toEqual(["bank-nominee", "bank-no-nominee"]);
  });

  it("leaves out a claim there is no paper for", () => {
    const papers = withFields("pan", {}, without("passbook"));
    const result = run({ papers });
    expect(result.fixes[0].holdsUp).toEqual(["epf"]);
    expect(last(result)).toMatchObject({ holdsUp: ["epf"], office: "The EPFO office" });
    expect(last(result).ruleIds.some((id) => id.startsWith("bank"))).toBe(false);
  });

  it("does not call a certificate corrected when it was right", () => {
    const text = JSON.stringify(run({ papers: withFields("death_certificate", { name: "Rajesh Kumar Rao" }) }).fixes);
    expect(text).toContain("The death certificate");
    expect(text).not.toContain("corrected");
  });
});

describe("odd input", () => {
  it("no papers", () => {
    expect(run({ papers: [], answers: {} })).toMatchObject({ reference: null, differences: [], questions: [], excluded: [], fixes: [] });
  });

  it("a paper with no readable name is asked about, not matched", () => {
    expect(run({ papers: withFields("pf", { name: null }) }).questions).toContain("pf");
  });

  it("uses the next paper when the PAN card has no readable name or is missing", () => {
    expect(run({ papers: withFields("pan", { name: " " }) }).reference).toBe("pf");
    expect(run({ papers: without("pan") }).reference).toBe("pf");
    expect(run({ papers: without("pan", "pf") }).reference).toBe("passbook");
    expect(run({ papers: without("pan", "pf", "passbook") }).reference).toBeNull();
  });

  it("does not tell the family to bring a paper they do not have", () => {
    expect(JSON.stringify(run({ papers: without("pan") }).fixes)).not.toContain("PAN card");
  });

  it("offers the proof chain only when shared numbers link the passbook", () => {
    const answers = { passbook: "same_person" } as const;
    const proof = (papers: Paper[]) => run({ papers, answers }).fixes.find((f) => f.paper === "passbook")!.proof;
    expect(proof(without("pf", "death_certificate"))).not.toContain("The proof chain");
    expect(proof(without("death_certificate"))).toContain("The proof chain");
  });

  it("only uses rules that exist and numbers the steps from 1", () => {
    for (const result of [run(), run({ bankHasNominee: null }), run({ papers: without("passbook") })]) {
      result.fixes.flatMap((f) => f.ruleIds).forEach((id) => expect(getRule(id).id).toBe(id));
      expect(result.fixes.map((f) => f.order)).toEqual(result.fixes.map((_, i) => i + 1));
    }
  });
});
