import { readFileSync } from "node:fs";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Worker } from "tesseract.js";
import { agree, findDetails, type Word } from "@/lib/read/findDetails";
import { openReader, readPhoto } from "@/lib/read/readPhoto";
import type { PaperKind } from "@/lib/types";

/** Tilted, slightly blurred photos of fictional papers. What cannot be read must stay blank, never wrong. */
const PHOTOS: [string, PaperKind, object][] = [
  ["pan_old", "pan", { name: "RAJESH KUMAR RAO", fatherName: "VENKATESH RAO", pan: "ZZZPR0000Z" }],
  ["pan_new", "pan", { name: "RAJESH KUMAR RAO", fatherName: "VENKATESH RAO", pan: "ZZZPR0000Z" }],
  ["passbook", "passbook", { name: "R. K. Rao", accountNumber: "000000004821" }],
  ["passbook2", "passbook", { accountNumber: "000000004821" }],
  ["pf", "pf", { name: "Rajesh K Rao", accountNumber: "000000004821" }],
  ["death", "death_certificate", { name: "Rajash Kumar Rao", fatherName: "Venkatesh Rao" }],
  ["death2", "death_certificate", { name: "RAJASH KUMAR RAO", fatherName: null }],
];

describe("reading a photo on the device", () => {
  let reader: Worker;
  beforeAll(async () => {
    reader = await openReader({ langPath: "node_modules/@tesseract.js-data/eng/4.0.0_best_int", cacheMethod: "none" });
  }, 20_000);
  afterAll(() => reader?.terminate());

  it.each(PHOTOS)("%s", async (file, kind, expected) => {
    const paper = await readPhoto(reader, kind, readFileSync(`tests/data/papers/${file}.jpg`));
    expect(paper?.fields).toMatchObject(expected);
  }, 20_000);
});

const line = (text: string, y = 0, confidence = 95): Word[] => {
  let x = 0;
  return text.split(" ").map((t) => {
    const word = { text: t, confidence, x0: x, y0: y, x1: x + t.length * 10, y1: y + 20 };
    x = word.x1 + 8;
    return word;
  });
};

describe("findDetails", () => {
  it("never takes another person's name", () => {
    const lines = [line("Nominee Name : Sunita Rao"), line("Name of mother : Lakshmi Rao", 40), line("Bank Name : Sample Bank", 80)];
    expect(findDetails("passbook", lines).name).toBeNull();
    expect(findDetails("death_certificate", lines).name).toBeNull();
  });

  it("marks a word it could hardly read", () => {
    expect(findDetails("pf", [line("Member Name : Rajesh Rao", 0, 60)])).toMatchObject({ name: "Rajesh Rao", unclear: ["name"] });
  });

  it("puts right a zero read as O in a PAN, and asks for a check", () => {
    expect(findDetails("pan", [line("ZZZPROO00Z")])).toMatchObject({ pan: "ZZZPR0000Z", unclear: ["pan"] });
  });

  it("does not offer an account number with letters in it", () => {
    expect(findDetails("passbook", [line("Account No : 0000O4821")]).accountNumber).toBeNull();
  });

  it("asks for a check when two readings disagree", () => {
    const reading = (name: string) => ({ name, accountNumber: null, unclear: [] });
    expect(agree("passbook", reading("Rajesh Rao"), reading("Rajash Rao")).unclear).toEqual(["name"]);
    expect(agree("passbook", reading("Rajesh Rao"), reading("Rajesh Rao")).unclear).toEqual([]);
  });
});
