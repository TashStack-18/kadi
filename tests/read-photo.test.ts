import { readFileSync } from "node:fs";
import sharp from "sharp";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Worker } from "tesseract.js";
import { clearGrid } from "@/lib/read/clearGrid";
import { agree, fillIn, findDetails, type Word } from "@/lib/read/findDetails";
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
  ["death2", "death_certificate", { name: "RAJASH KUMAR RAO", fatherName: "VENKATESH RAO" }],
  ["hi_death", "death_certificate", { name: "राजश कुमार राव", fatherName: "वेंकटेश राव" }],
  ["hi_death2", "death_certificate", { name: "RAJESH KUMAR RAO", fatherName: "VENKATESH RAO" }],
  ["hi_passbook", "passbook", { name: "राजेश कुमार राव", accountNumber: "000000004821" }],
  ["hi_passbook2", "passbook", { name: "श्री राजेश राव", accountNumber: null }],
  ["hi_pf", "pf", { name: "राजेश कुमार राव" }],
];

/** The browser does this with a canvas. */
async function withoutGrid(photo: unknown) {
  const { data, info } = await sharp(photo as Buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  clearGrid(new Uint8ClampedArray(data.buffer, data.byteOffset, data.length), info.width, info.height);
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

describe("reading a photo on the device", () => {
  let reader: Worker;
  beforeAll(async () => {
    reader = await openReader({ langPath: "public/reader", cacheMethod: "none" });
  }, 20_000);
  afterAll(() => reader?.terminate());

  it.each(PHOTOS)("%s", async (file, kind, expected) => {
    const paper = await readPhoto(reader, kind, readFileSync(`tests/data/papers/${file}.jpg`), withoutGrid);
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

  it("finds Hindi labels, and never takes another person's name", () => {
    const paper = [line("5. पिता / पति का नाम : वेंकटेश राव"), line("6. माता का नाम : लक्ष्मी राव", 40)];
    expect(findDetails("death_certificate", paper)).toMatchObject({ name: null, fatherName: "वेंकटेश राव" });
    expect(findDetails("death_certificate", [...paper, line("मृतक का नाम : राजेश राव", 80)]).name).toBe("राजेश राव");
    const others = [line("नामिती का नाम : सुनीता राव"), line("बैंक का नाम : नमूना बैंक", 40), line("नामिती : सुनीता राव", 80)];
    expect(findDetails("passbook", others).name).toBeNull();
  });

  it("reads Hindi digits in an account number", () => {
    expect(findDetails("passbook", [line("खाता संख्या : ०००० ४८२१")]).accountNumber).toBe("00004821");
  });

  it("keeps the English name when a paper prints both, and drops mixed letters", () => {
    const name = (text: string) => findDetails("pf", [line(`सदस्य का नाम : ${text}`)]).name;
    expect(name("राजेश राव / RAJESH RAO")).toBe("RAJESH RAO");
    expect(name("Fader राव | RAJESH RAO")).toBe("RAJESH RAO");
    expect(name("Fader राव")).toBeNull();
  });

  it("lets the Hindi look fill gaps, but never change a sure English reading", () => {
    const english = { name: "Rajesh Rao", fatherName: "TT Tat", unclear: ["fatherName"] };
    const both = { name: "राजश", fatherName: "वेंकटेश राव", unclear: [] };
    expect(fillIn("death_certificate", english, both)).toEqual({
      name: "Rajesh Rao",
      fatherName: "वेंकटेश राव",
      unclear: ["fatherName"],
    });
  });

  it("asks for a check when two readings disagree", () => {
    const reading = (name: string) => ({ name, accountNumber: null, unclear: [] });
    expect(agree("passbook", reading("Rajesh Rao"), reading("Rajash Rao")).unclear).toEqual(["name"]);
    expect(agree("passbook", reading("Rajesh Rao"), reading("Rajesh Rao")).unclear).toEqual([]);
  });
});

describe("clearGrid", () => {
  it("removes a table's lines and leaves the words", () => {
    const [width, height] = [400, 200];
    const pixels = new Uint8ClampedArray(width * height * 4).fill(220);
    const ink = (x: number, y: number) => pixels.fill(20, 4 * (y * width + x), 4 * (y * width + x) + 3);
    const at = (x: number, y: number) => pixels[4 * (y * width + x)];
    for (let x = 50; x < 130; x++) [40, 80].forEach((y) => ink(x, y));
    for (let y = 40; y <= 80; y++) [50, 129].forEach((x) => ink(x, y));
    for (let x = 70; x < 100; x++) for (let y = 55; y < 60; y++) ink(x, y);
    clearGrid(pixels, width, height);
    expect(at(90, 40)).toBeGreaterThan(150);
    expect(at(50, 60)).toBeGreaterThan(150);
    expect(at(85, 57)).toBe(20);
  });
});
