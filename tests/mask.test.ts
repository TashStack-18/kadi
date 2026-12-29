import { expect, it } from "vitest";
import { mask } from "@/lib/mask";

it("shows only the last four characters", () => {
  expect(mask("000000004821")).toBe("•••• 4821");
});

it("ignores spaces and hyphens", () => {
  expect(mask("ZZZX-R000 0Z")).toBe("•••• 000Z");
});

it("hides a number too short to mask", () => {
  expect(mask("12")).toBe("••••");
  expect(mask("4821")).toBe("••••");
});

it("says when the paper has no number", () => {
  expect(mask(null)).toBe("Not on this paper");
  expect(mask("  ")).toBe("Not on this paper");
});
