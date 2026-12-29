import { describe, expect, it } from "vitest";
import { getRule, rules } from "@/lib/rules/rules";
import { raoPapers } from "@/lib/sample/rao";
import { raoResult } from "@/lib/sample/rao-result";

describe("rules", () => {
  it("have unique ids", () => {
    expect(new Set(rules.map((r) => r.id)).size).toBe(rules.length);
  });

  it.each(rules)("$id has a source link and a real date", (rule) => {
    expect(rule.source).not.toBe("");
    expect(rule.url).toMatch(/^https:\/\//);
    expect(new Date(rule.checkedOn).toISOString().slice(0, 10)).toBe(rule.checkedOn);
  });

  it.each(rules.filter((r) => r.level !== "official"))("$id warns the family", (rule) => {
    expect(rule.caution).not.toBeNull();
  });

  it("throws on an unknown id", () => {
    expect(() => getRule("nope")).toThrow("Unknown rule: nope");
  });
});

describe("the expected Rao result", () => {
  it("only uses rules that exist", () => {
    for (const id of raoResult.fixes.flatMap((f) => f.ruleIds)) expect(getRule(id).id).toBe(id);
  });

  it("puts the death certificate first and the claims last", () => {
    expect(raoResult.fixes.map((f) => f.paper)).toEqual(["death_certificate", "pf", "passbook", null]);
    expect(raoResult.fixes.map((f) => f.order)).toEqual([1, 2, 3, 4]);
  });

  it("never shows a full number", () => {
    const shown = JSON.stringify(raoResult);
    for (const { fields } of raoPapers)
      for (const n of [fields.pan, fields.accountNumber, fields.uan]) if (n) expect(shown).not.toContain(n);
  });
});
