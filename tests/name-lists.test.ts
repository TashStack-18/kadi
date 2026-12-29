import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { analyseCase } from "@/lib/case/analyse";
import { matchNames } from "@/lib/match/names";
import { raoPapers } from "@/lib/sample/rao";

const read = (file: string) =>
  readFileSync(new URL(`./data/${file}`, import.meta.url), "utf8").trim().split("\n").slice(1).map((line) => line.split(","));
const variants = read("name-variants.csv");
const names = read("names-hindi.csv");

describe("names collected from Wikidata and Wiktionary", () => {
  it("never calls two spellings of one name different people", () => {
    expect(variants.length).toBeGreaterThan(90);
    expect(variants.filter(([a, b]) => matchNames(`${a} Rao`, `${b} Rao`).verdict === "different")).toEqual([]);
  });

  it("never rules out a death certificate for a spelling variant", () => {
    const ruledOut = variants.filter(([a, b]) => {
      const papers = raoPapers
        .filter((p) => p.kind === "pan" || p.kind === "death_certificate")
        .map((p) => ({ ...p, fields: { ...p.fields, name: `${p.kind === "pan" ? a : b} Rao` } }));
      return analyseCase({ papers, answers: {}, bankHasNominee: null }).excluded.length > 0;
    });
    expect(ruledOut).toEqual([]);
  });

  it("asks when a name is in Hindi on one paper and English on another", () => {
    expect(names.filter(([name, hindi]) => matchNames(`${name} Rao`, `${hindi} राव`).verdict !== "unsure")).toEqual([]);
  });

  it("never joins two names that are spelt differently in both languages", () => {
    const joined: string[] = [];
    let checked = 0;
    names.forEach(([a, hindiA], i) => {
      for (const [b, hindiB] of names.slice(i + 1)) {
        if (a === b || hindiA === hindiB) continue;
        checked++;
        if (["same", "spelling_variant"].includes(matchNames(`${a} Rao`, `${b} Rao`).verdict)) joined.push(`${a} and ${b}`);
      }
    });
    expect(checked).toBeGreaterThan(45_000);
    expect(joined).toEqual([]);
  });
});
