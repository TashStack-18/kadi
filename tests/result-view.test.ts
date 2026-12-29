import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ResultView } from "@/components/ResultView";
import { raoPapers } from "@/lib/sample/rao";
import { raoAnsweredCase, raoResult } from "@/lib/sample/rao-result";
import type { CaseInput, CaseResult } from "@/lib/types";

const render = (input: Partial<CaseInput> = {}, result: Partial<CaseResult> = {}) =>
  renderToStaticMarkup(
    createElement(ResultView, {
      input: { ...raoAnsweredCase, ...input },
      result: { ...raoResult, ...result },
    }),
  );

const text = (html: string) => html.replace(/<[^>]*>/g, "");

describe("ResultView", () => {
  it("shows all four spellings and no full numbers", () => {
    const html = render();
    for (const { fields } of raoPapers) {
      expect(text(html)).toContain(fields.name);
      for (const n of [fields.pan, fields.accountNumber, fields.uan]) if (n) expect(html).not.toContain(n);
    }
  });

  it("says what is still unanswered", () => {
    const html = render({}, { questions: ["death_certificate"], fixes: [] });
    expect(text(html)).toContain("We need your help with a name");
    expect(html).toContain("Still to answer:");
    expect(text(html)).not.toContain("What to do, in order");
    expect(text(render())).toContain("What to do, in order");
  });

  it("explains a paper that was left out", () => {
    expect(render({}, { excluded: ["passbook"] })).toContain("This may belong to someone else");
  });

  it("shows a missing paper and an unproven link in words", () => {
    const html = render(
      { papers: raoPapers.filter((p) => p.kind !== "pf") },
      { chain: [{ ...raoResult.chain[0], strength: "unproven", basis: "The PF record is missing" }] },
    );
    expect(html).toContain("Not added");
    expect(html).toContain("Not proven yet");
  });

  it("shows a conflict in words", () => {
    const html = render({}, { chain: [{ ...raoResult.chain[0], strength: "conflict", basis: "Different accounts" }] });
    expect(html).toContain("These do not agree");
  });

  it("copes with an unreadable name and an empty case", () => {
    const nameless = { ...raoPapers[1], fields: { ...raoPapers[1].fields, name: null } };
    expect(render({ papers: [nameless] })).toContain("Name not readable");
    expect(render({ papers: [] }, { reference: null, differences: [], chain: [], fixes: [] })).toContain(
      "We found no name differences",
    );
  });

  it("keeps the unconfirmed EPF form warning in plain sight", () => {
    const html = render();
    const warning = html.indexOf("we could not confirm the current form");
    expect(warning).toBeGreaterThan(-1);
    expect(warning).toBeLessThan(html.lastIndexOf("Why? See the rules"));
  });
});
