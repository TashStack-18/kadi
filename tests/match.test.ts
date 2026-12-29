import { describe, expect, it } from "vitest";
import { matchNames } from "@/lib/match/names";
import { nameTokens } from "@/lib/match/normalize";
import { jaroWinkler, soundKey } from "@/lib/match/similarity";

const verdict = (a: string | null, b: string | null) => matchNames(a, b).verdict;

describe("nameTokens", () => {
  it.each([
    ["Shri R.K. Rao", ["r", "k", "rao"]],
    ["LATE SMT. Sunita  Devi", ["sunita", "devi"]],
    ["RK Rao", ["r", "k", "rao"]],
    ["José D'Souza", ["jose", "dsouza"]],
    ["Rao, Rajesh-Kumar", ["rao", "rajesh", "kumar"]],
    ["Shri", []],
    ["श्री राजेश राव", ["राजेश", "राव"]],
    ["स्व. राजेश राव", ["राजेश", "राव"]],
    ["", []],
  ])("%s", (name, tokens) => expect(nameTokens(name)).toEqual(tokens));
});

describe("similarity", () => {
  it("scores equal words 1 and unrelated words low", () => {
    expect(jaroWinkler("rajesh", "rajesh")).toBe(1);
    expect(jaroWinkler("martha", "marhta")).toBeCloseTo(0.961, 3);
    expect(jaroWinkler("abc", "xyz")).toBe(0);
  });

  it("gives words that sound alike one key", () => {
    expect(soundKey("lakshmi")).toBe(soundKey("laxmi"));
    expect(soundKey("vikas")).toBe(soundKey("wikash"));
    expect(soundKey("rajesh")).not.toBe(soundKey("rakesh"));
  });
});

describe("matchNames", () => {
  it.each([
    ["RAJESH KUMAR RAO", "Rajesh Kumar Rao", "same"],
    ["Rao Rajesh Kumar", "Rajesh Kumar Rao", "same"],
    ["R. K. Rao", "Rajesh Kumar Rao", "initials"],
    ["Rajesh K Rao", "Rajesh Kumar Rao", "initials"],
    ["Rao R K", "Rajesh Kumar Rao", "initials"],
    ["S. Ramesh", "Ramesh Subramaniam", "initials"],
    ["Sunita Sharma", "Sunita Devi Sharma", "added_word"],
    ["Laxmi Rao", "Lakshmi Rao", "spelling_variant"],
    ["Rajash Kumar Rao", "Rajesh Kumar Rao", "unsure"],
    ["Anil Mehta", "Rajesh Kumar Rao", "different"],
    ["Rajesh Kumar Sharma", "Rajesh Kumar Rao", "different"],
    [null, "Rajesh Kumar Rao", "unsure"],
    ["", "", "unsure"],
  ])("%s / %s is %s", (a, b, expected) => {
    expect(verdict(a, b)).toBe(expected);
    expect(verdict(b, a)).toBe(expected);
  });

  // The costly mistake is calling two people one. None of these may pass without asking.
  it.each([
    ["Rakesh Kumar Rao", "Rajesh Kumar Rao"],
    ["Suresh Rao", "Ramesh Rao"],
    ["Sunil Sharma", "Anil Sharma"],
    ["Sunita Sharma", "Sunil Sharma"],
    ["Rajesh Rai", "Rajesh Rao"],
    ["Rajesh Rao", "Rajeshwari Rao"],
    ["K. R. Rao", "Rajesh Kumar Rao"],
    ["Rajesh Rao", "Rajesh Venkatesh Rao"],
    ["Sunita Devi", "Sunita Sharma"],
    ["A. Rao", "Rajesh Rao"],
    ["राजेश राव", "Rajesh Rao"],
  ])("never waves through %s / %s", (a, b) => {
    expect(["unsure", "different"]).toContain(verdict(a, b));
  });

  it("explains itself with the exact words", () => {
    expect(matchNames("Rajash Kumar Rao", "Rajesh Kumar Rao").reason).toBe(
      "'Rajash' and 'Rajesh' differ by one letter. That could be a typing mistake or another person.",
    );
    expect(matchNames("R. K. Rao", "Rajesh Kumar Rao").reason).toBe(
      "'R' can stand for 'Rajesh' and 'K' for 'Kumar'. The other word matches.",
    );
    expect(matchNames("Sunita Devi Sharma", "Sunita Sharma").reason).toContain("'Devi'");
  });

  it("keeps the score between 0 and 1, highest for the same name", () => {
    const score = (a: string) => matchNames(a, "Rajesh Kumar Rao").score;
    expect(score("Rajesh Kumar Rao")).toBe(1);
    expect(score("Rajash Kumar Rao")).toBeGreaterThan(score("Anil Mehta"));
    for (const n of ["", "X", "Anil Mehta", "R K Rao"]) {
      expect(score(n)).toBeGreaterThanOrEqual(0);
      expect(score(n)).toBeLessThanOrEqual(1);
    }
  });

  it("copes with a very long name", () => {
    const long = Array.from({ length: 40 }, (_, i) => `name${i}`).join(" ");
    expect(verdict(long, "Rajesh Rao")).toBe("unsure");
  });
});

describe("names in different scripts", () => {
  it.each([
    ["राजेश राव", "Rajesh Rao"],
    ["ರಾಜೇಶ್ ರಾವ್", "Rajesh Rao"],
    ["राजेश राव", "ರಾಜೇಶ್ ರಾವ್"],
    ["R. Rao", "राजेश राव"],
  ])("asks the family about %s and %s", (a, b) => {
    expect(matchNames(a, b).verdict).toBe("unsure");
    expect(matchNames(a, b).reason).toMatch(/different scripts/);
  });
});
