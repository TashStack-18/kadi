import { describe, expect, it } from "vitest";
import { nameAdvice } from "@/lib/case/advice";
import { matchNames } from "@/lib/match/names";
import type { ChainLink, Difference } from "@/lib/types";

const difference = (a: string, b = "Rajesh Kumar Rao"): Difference => ({
  paper: "death_certificate",
  reference: "pan",
  match: matchNames(a, b),
  holdsUp: ["bank", "epf"],
});
const link = (strength: ChainLink["strength"]): ChainLink[] => [
  { from: "pan", to: "death_certificate", strength, basis: "x" },
];
const kind = (a: string, strength: ChainLink["strength"] = "weak", b?: string) =>
  nameAdvice(difference(a, b), link(strength))?.kind;

describe("nameAdvice", () => {
  it("says it may be a spelling mistake when one vowel differs and another detail agrees", () => {
    expect(kind("Rajash Kumar Rao")).toBe("spelling");
    expect(kind("RAJASH KUMAR RAO")).toBe("spelling");
  });

  it("does not say so without a detail that agrees", () => {
    expect(kind("Rajash Kumar Rao", "unproven")).toBe("unclear");
    expect(kind("Rajash Kumar Rao", "conflict")).toBe("unclear");
    expect(nameAdvice(difference("Rajash Kumar Rao"), [])?.kind).toBe("unclear");
  });

  // These can easily be two people, so Kadi must not lean towards "same".
  it.each([
    ["Rakesh Kumar Rao", "Rajesh Kumar Rao"],
    ["Rajash Kumer Rao", "Rajesh Kumar Rao"],
    ["Sunita Rao", "Sunil Rao"],
    ["Rajesha Kumar Rao", "Rajesh Kumar Rao"],
  ])("never leans towards same for %s / %s", (a, b) => {
    expect(kind(a, "weak", b)).not.toBe("spelling");
  });

  it("gives no advice when the matcher was not unsure", () => {
    expect(nameAdvice(difference("R. K. Rao"), link("strong"))).toBeNull();
    expect(nameAdvice(difference("Anil Mehta"), link("weak"))).toBeNull();
  });
});
