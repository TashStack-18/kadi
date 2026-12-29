import { expect, it } from "vitest";
import { nameParts } from "@/lib/nameParts";

const marked = (name: string, reference: string | null) =>
  nameParts(name, reference).map((p) => (p.differs ? `[${p.text}]` : p.text)).join("");

it("marks the one letter that differs", () => {
  expect(marked("Rajash Kumar Rao", "Rajesh Kumar Rao")).toBe("Raj[a]sh Kumar Rao");
});

it("marks initials", () => {
  expect(marked("R. K. Rao", "Rajesh Kumar Rao")).toBe("[R.] [K.] Rao");
  expect(marked("Rajesh K Rao", "Rajesh Kumar Rao")).toBe("Rajesh [K] Rao");
});

it("marks a word the other name does not have", () => {
  expect(marked("Sunita Devi Sharma", "Sunita Sharma")).toBe("Sunita [Devi] Sharma");
});

it("ignores capitals and full stops", () => {
  expect(marked("RAJESH KUMAR RAO.", "Rajesh Kumar Rao")).toBe("RAJESH KUMAR RAO.");
});

it("joins neighbouring letters into one mark", () => {
  expect(marked("Rakish Rao", "Rajesh Rao")).toBe("Ra[ki]sh Rao");
});

it("marks nothing without a reference", () => {
  expect(marked("Rajesh Rao", null)).toBe("Rajesh Rao");
});

it("never changes the text itself", () => {
  const name = "Smt.  Laxmi  Rao";
  expect(nameParts(name, "Lakshmi Rao").map((p) => p.text).join("")).toBe(name);
});
