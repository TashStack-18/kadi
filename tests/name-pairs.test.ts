import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { matchNames } from "@/lib/match/names";

const lines = readFileSync(new URL("./data/name-pairs.csv", import.meta.url), "utf8").trim().split("\n");
const rows = lines.slice(1).map((line) => line.split(","));

test("the labelled pairs are well formed", () => {
  expect(lines[0]).toBe("a,b,same_person,expected_verdict,note");
  expect(rows.filter((r) => r.length !== 5 || r.some((field) => !field || field.includes('"')))).toEqual([]);
  expect(rows.length).toBeGreaterThanOrEqual(90);
  expect(rows.length).toBeLessThanOrEqual(110);
  expect(rows.filter((r) => r[4].startsWith("holdout"))).toHaveLength(30);
  expect(rows.filter((r) => !["yes", "no"].includes(r[2]))).toEqual([]);
  const verdicts = ["same", "initials", "added_word", "spelling_variant", "unsure", "different"];
  expect(rows.filter((r) => !verdicts.includes(r[3]))).toEqual([]);
});

test("different people are never called the same person", () => {
  const wrong = rows
    .filter((r) => r[2] === "no")
    .map(([a, b]) => ({ a, b, verdict: matchNames(a, b).verdict }))
    .filter((r) => r.verdict === "same" || r.verdict === "spelling_variant");
  expect(wrong).toEqual([]);
});
