import { describe, expect, it } from "vitest";
import { boxFromDrag, fitWithin, scaleBox } from "@/lib/blackout/image";

describe("fitWithin", () => {
  it("shrinks the longest side", () => {
    expect(fitWithin(4000, 3000, 1600)).toEqual({ width: 1600, height: 1200 });
    expect(fitWithin(3000, 4000, 1600)).toEqual({ width: 1200, height: 1600 });
  });

  it("never enlarges", () => {
    expect(fitWithin(800, 600, 1600)).toEqual({ width: 800, height: 600 });
  });

  it("keeps at least one pixel on a very thin image", () => {
    expect(fitWithin(10000, 1, 1600)).toEqual({ width: 1600, height: 1 });
  });
});

describe("boxFromDrag", () => {
  const image = { width: 1000, height: 500 };

  it("works in any drag direction", () => {
    const box = { x: 100, y: 50, width: 200, height: 100 };
    expect(boxFromDrag({ x: 100, y: 50 }, { x: 300, y: 150 }, image)).toEqual(box);
    expect(boxFromDrag({ x: 300, y: 150 }, { x: 100, y: 50 }, image)).toEqual(box);
  });

  it("stops at the edges of the photo", () => {
    expect(boxFromDrag({ x: 900, y: 400 }, { x: 1500, y: 900 }, image)).toEqual({
      x: 900, y: 400, width: 100, height: 100,
    });
    expect(boxFromDrag({ x: 50, y: 50 }, { x: -20, y: -20 }, image)).toEqual({ x: 0, y: 0, width: 50, height: 50 });
  });
});

describe("scaleBox", () => {
  it("rounds outwards so no edge is left showing", () => {
    expect(scaleBox({ x: 101, y: 51, width: 99, height: 49 }, 0.4)).toEqual({ x: 40, y: 20, width: 40, height: 20 });
  });
});
