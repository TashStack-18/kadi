import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contentPolicy } from "@/proxy";

describe("security", () => {
  it("has no server route that could receive a paper", () => {
    expect(existsSync("app/api")).toBe(false);
  });

  it("lets the page talk only to this site, and run only our scripts", () => {
    const policy = contentPolicy("abc");
    expect(policy).toContain("connect-src 'self';");
    expect(policy).toContain("'nonce-abc'");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy.match(/script-src[^;]*/)![0]).not.toMatch(/'unsafe-(inline|eval)'/);
  });
});
