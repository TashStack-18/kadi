import { describe, expect, it } from "vitest";
import { raoPapers } from "@/lib/sample/rao";
import { PAPER_KINDS } from "@/lib/types";

const byKind = Object.fromEntries(raoPapers.map((p) => [p.kind, p.fields]));

describe("the fictional Rao papers", () => {
  it("has one of each paper", () => {
    expect(raoPapers.map((p) => p.kind).sort()).toEqual([...PAPER_KINDS].sort());
  });

  it("writes the name four different ways", () => {
    expect(new Set(raoPapers.map((p) => p.fields.name)).size).toBe(4);
  });

  it("shares the numbers the proof chain depends on", () => {
    expect(byKind.passbook.accountNumber).toBe(byKind.pf.accountNumber);
    expect(byKind.pf.pan).toBe(byKind.pan.pan);
    expect(byKind.pan.fatherName).toBe(byKind.death_certificate.fatherName);
  });

  it("cannot be mistaken for a real PAN", () => {
    // The fourth letter of a real PAN is a holder type; X is not one.
    expect(byKind.pan.pan?.[3]).toBe("X");
  });
});
