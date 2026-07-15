import { describe, expect, it } from "vitest";
import { cryptoUint32, randomInt } from "~/utils/random";

const UINT32_RANGE = 0x100000000;

function sequence(...values: number[]): () => number {
  let index = 0;
  return () => {
    const value = values[index];
    if (value === undefined) {
      throw new Error("sequence exhausted");
    }
    index += 1;
    return value;
  };
}

describe("randomInt", () => {
  it("maps the smallest source value to zero", () => {
    expect(randomInt(6, sequence(0))).toBe(0);
  });

  it("applies the modulus to in-range values", () => {
    expect(randomInt(6, sequence(10))).toBe(4);
  });

  it("resamples values in the biased tail", () => {
    const limit = UINT32_RANGE - (UINT32_RANGE % 6);
    expect(randomInt(6, sequence(limit, UINT32_RANGE - 1, 7))).toBe(1);
  });

  it("accepts the largest unbiased value", () => {
    const limit = UINT32_RANGE - (UINT32_RANGE % 6);
    expect(randomInt(6, sequence(limit - 1))).toBe(5);
  });

  it("rejects bounds that cannot be sampled", () => {
    expect(() => randomInt(0)).toThrow(RangeError);
    expect(() => randomInt(-3)).toThrow(RangeError);
    expect(() => randomInt(2.5)).toThrow(RangeError);
    expect(() => randomInt(UINT32_RANGE + 1)).toThrow(RangeError);
  });
});

describe("cryptoUint32", () => {
  it("produces integers within 32 bits", () => {
    for (let i = 0; i < 100; i += 1) {
      const value = cryptoUint32();
      expect(Number.isInteger(value)).toBe(true);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(UINT32_RANGE);
    }
  });
});
