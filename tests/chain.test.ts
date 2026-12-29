import { describe, expect, it } from "vitest";
import { buildChain, hasStrongPath } from "@/lib/chain/build";
import { raoPapers } from "@/lib/sample/rao";
import { raoResult } from "@/lib/sample/rao-result";
import type { Paper, PaperFields, PaperKind } from "@/lib/types";

const change = (kind: PaperKind, fields: Partial<PaperFields>, unclear: Paper["unclear"] = []) =>
  raoPapers.map((p) => (p.kind === kind ? { ...p, fields: { ...p.fields, ...fields }, unclear } : p));
const strengths = (papers: Paper[]) => buildChain(papers).map((link) => link.strength);

describe("buildChain", () => {
  it("proves the Rao papers as expected", () => {
    expect(buildChain(raoPapers)).toEqual(raoResult.chain);
  });

  it("always returns the three links in order, even with no papers", () => {
    expect(buildChain([]).map((l) => [l.from, l.to])).toEqual([
      ["passbook", "pf"],
      ["pf", "pan"],
      ["pan", "death_certificate"],
    ]);
    expect(strengths([])).toEqual(["unproven", "unproven", "unproven"]);
  });

  it("is unproven when the PF record is missing", () => {
    const chain = buildChain(raoPapers.filter((p) => p.kind !== "pf"));
    expect(chain.map((l) => l.strength)).toEqual(["unproven", "unproven", "weak"]);
    expect(chain[0].basis).toBe("The PF record is missing");
  });

  it("ignores spaces, hyphens, capitals and leading zeros in numbers", () => {
    expect(strengths(change("pf", { pan: "zzzx-r000 0z", accountNumber: "0000 0000 4821" }))).toEqual(["strong", "strong", "weak"]);
    expect(strengths(change("pf", { accountNumber: "00000000004821" }))[0]).toBe("strong");
  });

  it("is a conflict when a full number or the father's name differs", () => {
    expect(strengths(change("passbook", { accountNumber: "000000009999" }))[0]).toBe("conflict");
    expect(strengths(change("pf", { pan: "ZZZXR0001Z" }))[1]).toBe("conflict");
    expect(strengths(change("death_certificate", { fatherName: "Suresh Mehta" }))[2]).toBe("conflict");
  });

  it("does not trust a hidden, short or unclear number", () => {
    expect(strengths(change("pf", { accountNumber: "XXXXXXXX4821" }))[0]).toBe("unproven");
    expect(strengths(change("pf", { pan: "ZZZX****0Z" }))[1]).toBe("unproven");
    expect(strengths(change("pf", { pan: "ZZZXR00" }))[1]).toBe("unproven");
    expect(strengths(change("passbook", { accountNumber: "482" }))[0]).toBe("unproven");
    expect(strengths(change("pf", { accountNumber: "000000004821" }, ["accountNumber"]))[0]).toBe("unproven");
    expect(strengths(change("pf", { accountNumber: "000000009999" }, ["accountNumber"]))[0]).toBe("unproven");
  });

  it("never links two zero-filled numbers", () => {
    const zero = change("pf", { accountNumber: "000000000000" }).map((p) =>
      p.kind === "passbook" ? { ...p, fields: { ...p.fields, accountNumber: "000000000000" } } : p,
    );
    expect(strengths(zero)[0]).toBe("unproven");
  });

  it("asks nothing of an unsure father's name", () => {
    expect(strengths(change("death_certificate", { fatherName: "Venkatash Rao" }))[2]).toBe("unproven");
    expect(strengths(change("death_certificate", { fatherName: "V. Rao" }))[2]).toBe("weak");
  });

  it("never shows a full number", () => {
    const text = JSON.stringify([buildChain(raoPapers), buildChain(change("pf", { pan: "ZZZXR0001Z" }))]);
    expect(text).not.toMatch(/ZZZXR000|000000004821/);
  });
});

describe("hasStrongPath", () => {
  it("follows strong links in either direction, and only strong ones", () => {
    const chain = buildChain(raoPapers);
    expect(hasStrongPath(chain, "passbook", "pan")).toBe(true);
    expect(hasStrongPath(chain, "pan", "passbook")).toBe(true);
    expect(hasStrongPath(chain, "death_certificate", "pan")).toBe(false);
  });
});
