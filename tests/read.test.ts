import { afterEach, describe, expect, it, vi } from "vitest";
import { raoPapers } from "@/lib/sample/rao";

const parse = vi.fn();
vi.mock("@anthropic-ai/sdk", async (load) => {
  const real = await load<typeof import("@anthropic-ai/sdk")>();
  class Fake {
    messages = { parse };
  }
  return { ...real, default: Object.assign(Fake, { APIError: real.APIError }) };
});

import { POST } from "@/app/api/read/route";
import { FIELDS, readingSchema, toPaper } from "@/lib/read/schema";

const jpeg = (size = 100) => new File([new Uint8Array([0xff, 0xd8, 0xff]), new Uint8Array(size)], "p.jpg", { type: "image/jpeg" });
const post = (kind: string, image: File | string) => {
  const body = new FormData();
  body.set("kind", kind);
  body.set("image", image);
  return POST(new Request("http://localhost/api/read", { method: "POST", body }));
};
const errorOf = async (response: Response) => [response.status, (await response.json()).error];

afterEach(() => {
  vi.unstubAllEnvs();
  parse.mockReset();
});

describe("toPaper", () => {
  it("turns blanks into null and drops unknown unclear fields", () => {
    const paper = toPaper("pan", { name: " Rajash Rao ", fatherName: "  ", pan: null, unclear: ["pan", "photo", "accountNumber"] });
    expect(paper.fields).toMatchObject({ name: "Rajash Rao", fatherName: null, pan: null });
    expect(paper.unclear).toEqual(["pan"]);
  });

  it("keeps only what that paper needs", () => {
    expect(FIELDS.passbook).toEqual(["name", "accountNumber"]);
    expect(Object.keys(readingSchema("death_certificate").shape).sort()).toEqual(["fatherName", "name", "unclear"]);
  });

  it("drops a twelve-digit number that turns up in a name", () => {
    expect(toPaper("pan", { name: "Rao 1234 5678 9012", fatherName: null, pan: null, unclear: [] })).toMatchObject({
      fields: { name: null },
      unclear: ["name"],
    });
  });
});

describe("POST /api/read", () => {
  it("says when there is no key, and calls nothing", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    expect(await errorOf(await post("pan", jpeg()))).toEqual([503, "no_key"]);
    expect(parse).not.toHaveBeenCalled();
  });

  it("refuses bad files before calling the AI", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "test");
    expect(await errorOf(await post("passport", jpeg()))).toEqual([400, "bad_image"]);
    expect(await errorOf(await post("pan", "text"))).toEqual([400, "bad_image"]);
    expect(await errorOf(await post("pan", new File(["not a jpeg"], "x.jpg", { type: "image/jpeg" })))).toEqual([400, "bad_image"]);
    expect(await errorOf(await post("pan", jpeg(4 * 1024 * 1024)))).toEqual([413, "too_large"]);
    expect(parse).not.toHaveBeenCalled();
  });

  it("returns the paper exactly as read", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "test");
    parse.mockResolvedValue({ stop_reason: "end_turn", parsed_output: { name: "Rajash Kumar Rao", fatherName: "Venkatesh Rao", unclear: [] } });
    const response = await post("death_certificate", jpeg());
    expect(response.headers.get("cache-control")).toBe("no-store");
    const { paper } = await response.json();
    expect(paper.fields.name).toBe(raoPapers[3].fields.name);
  });

  it("falls back when the AI stops early, refuses or fails, without logging the paper", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "test");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    parse.mockResolvedValueOnce({ stop_reason: "refusal", parsed_output: null });
    expect(await errorOf(await post("pan", jpeg()))).toEqual([422, "unreadable"]);
    parse.mockRejectedValueOnce(new Error("Rajesh Kumar Rao secret"));
    expect(await errorOf(await post("pan", jpeg()))).toEqual([502, "service_down"]);
    expect(JSON.stringify(log.mock.calls)).not.toContain("Rajesh");
    log.mockRestore();
  });
});
