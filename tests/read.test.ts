import { describe, expect, it } from "vitest";
import { FIELDS, toPaper } from "@/lib/read/schema";

describe("toPaper", () => {
  it("turns blanks into null and drops unknown unclear fields", () => {
    const paper = toPaper("pan", { name: " Rajash Rao ", fatherName: "  ", pan: null, unclear: ["pan", "photo", "accountNumber"] });
    expect(paper.fields).toMatchObject({ name: "Rajash Rao", fatherName: null, pan: null });
    expect(paper.unclear).toEqual(["pan"]);
  });

  it("keeps only what that paper needs", () => {
    expect(FIELDS.passbook).toEqual(["name", "accountNumber"]);
    expect(FIELDS.death_certificate).toEqual(["name", "fatherName"]);
  });

  it("drops a twelve-digit number that turns up in a name", () => {
    expect(toPaper("pan", { name: "Rao 1234 5678 9012", fatherName: null, pan: null, unclear: [] })).toMatchObject({
      fields: { name: null },
      unclear: ["name"],
    });
  });
});
