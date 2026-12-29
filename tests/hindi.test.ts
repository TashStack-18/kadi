import { globSync, readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FamilyQuestion } from "@/components/FamilyQuestion";
import { Language } from "@/components/Language";
import { ResultView } from "@/components/ResultView";
import { analyseCase } from "@/lib/case/analyse";
import { buildChain } from "@/lib/chain/build";
import { hi } from "@/lib/i18n/hi";
import { inHindi, pathIn, translator, withoutLang } from "@/lib/i18n/translate";
import { matchNames } from "@/lib/match/names";
import { rules } from "@/lib/rules/rules";
import { raoPapers } from "@/lib/sample/rao";
import { raoAnsweredCase } from "@/lib/sample/rao-result";
import { PAPER_KINDS, type Paper, type PaperFields } from "@/lib/types";

const missing = (texts: Iterable<string>) => [...new Set(texts)].filter((text) => !inHindi(text));

/** Papers with one field changed, to reach every sentence the logic can write. */
const papersWith = (change: Partial<PaperFields>, unclear: Paper["unclear"] = []) => [
  raoPapers,
  ...PAPER_KINDS.map((kind) =>
    raoPapers.map((p) => (p.kind === kind ? { ...p, fields: { ...p.fields, ...change }, unclear } : p)),
  ),
];

describe("Hindi", () => {
  it("covers every sentence written in the screens", () => {
    const files = globSync(["app/**/*.tsx", "components/*.tsx", "lib/blackout/image.ts", "lib/mask.ts"]);
    const texts = files.flatMap((file) => {
      const code = readFileSync(file, "utf8");
      // Whatever is passed to t(), and any other quoted sentence.
      return [
        ...code.matchAll(/\bt\(\s*"([^"]+)"/g),
        ...code.matchAll(/(?<!\bd=)"([A-Z“*][^"\n]*[a-z] [^"\n]+)"/g),
      ].map((found) => found[1]);
    });
    expect(texts.length).toBeGreaterThan(150);
    expect(missing(texts).filter((text) => text !== "Language / भाषा")).toEqual([]);
  });

  it("covers every rule, including what to take care about", () => {
    expect(missing(rules.flatMap((rule) => [rule.text, rule.caution ?? []].flat()))).toEqual([]);
  });

  it("covers every reason the name matcher gives", () => {
    const rows = readFileSync("tests/data/name-pairs.csv", "utf8").trim().split("\n").slice(1);
    const pairs = [
      ...rows.map((row) => row.split(",")),
      ["", "Rao"],
      ["राजेश", "Rajesh"],
      ["a b c d e f g h i j k l m n", "a"],
    ];
    expect(missing(pairs.map(([a, b]) => matchNames(a, b).reason))).toEqual([]);
  });

  it("covers every step and every link, whatever is missing or wrong", () => {
    const cases = [
      ...papersWith({ name: "Sunil Verma" }),
      ...papersWith({ name: "Rajesh Kumar Rao" }),
      ...papersWith({ fatherName: null, pan: null, accountNumber: null }),
      ...papersWith({ fatherName: "Mohan Das", pan: "ABCDE1234F", accountNumber: "99998888" }),
      ...papersWith({ fatherName: "V Rao", pan: "XXXX", accountNumber: "1234" }),
      ...papersWith({ fatherName: "Venkatash Rao" }),
      ...papersWith({}, ["fatherName", "pan", "accountNumber"]),
      ...PAPER_KINDS.map((kind) => raoPapers.filter((p) => p.kind !== kind)),
      ...PAPER_KINDS.map((kind) => raoPapers.filter((p) => p.kind === kind)),
      [],
    ];
    const texts = cases.flatMap((papers) => [
      ...buildChain(papers).map((link) => link.basis),
      ...analyseCase({ ...raoAnsweredCase, papers }).fixes.flatMap((fix) => [fix.title, fix.office, ...fix.proof]),
    ]);
    expect(missing(texts)).toEqual([]);
  });

  it("leaves no English on the question or the result, apart from names and sources", () => {
    const result = analyseCase(raoAnsweredCase);
    const show = (child: Parameters<typeof createElement>[2]) =>
      renderToStaticMarkup(createElement(Language, { lang: "hi", children: child }));
    const html =
      show(createElement(ResultView, { input: raoAnsweredCase, result })) +
      show(
        createElement(FamilyQuestion, { difference: result.differences[0], chain: result.chain, onAnswer: () => {} }),
      );
    const text = html
      .replace(/<a [^>]*lang="en".*?<\/a>/g, " ")
      .replace(/<\/?(mark|span)[^>]*>/g, "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&#x27;/g, "'");
    const known =
      /^(PAN|PF|EPFO|RBI|PPF|NOC|Joint|Declaration|initials?|indemnity|bond|D|IF|K|R|Z|Rajesh|Rajash|Kumar|Rao|Venkatesh|Sunita)$/;
    expect([...new Set(text.match(/[A-Za-z]+/g))].filter((word) => !known.test(word))).toEqual([]);
  });

  it("fills in names and numbers", () => {
    const t = translator("hi");
    expect(t("Same PAN (ending 000Z)")).toBe("एक ही PAN (आख़िर में 000Z)");
    expect(t("The PAN card and the PF record are missing")).toBe("PAN कार्ड और PF रिकॉर्ड नहीं हैं");
    expect(t("'R' can stand for 'Rajesh' and 'K' for 'Kumar'. The other word matches.")).toBe(
      "'R' का मतलब 'Rajesh' और 'K' का मतलब 'Kumar' हो सकता है। बाकी शब्द मिलता है।",
    );
    expect(translator("en")("{0} of {1} done", 1, 4)).toBe("1 of 4 done");
  });

  it("keeps the same blanks and has no headline marks", () => {
    const blanks = (text: string) => [...new Set(text.match(/\{\d\}/g))].sort();
    for (const [english, hindi] of Object.entries(hi)) {
      expect(blanks(hindi), english).toEqual(blanks(english));
      expect(hindi, english).not.toContain("*");
    }
  });

  it("moves between the two addresses of a page", () => {
    expect(pathIn("hi", "/")).toBe("/hi");
    expect(pathIn("hi", "/start")).toBe("/hi/start");
    expect(withoutLang("/hi")).toBe("/");
    expect(withoutLang("/hi/start")).toBe("/start");
    expect(withoutLang("/history")).toBe("/history");
  });
});
