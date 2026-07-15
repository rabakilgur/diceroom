import { describe, expect, it } from "vitest";
import { DICE, dieSpec, isDieType, rollDice, rollDie } from "~/utils/dice";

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

describe("rollDie", () => {
  it("hits the lowest face for every die in the set", () => {
    for (const { sides } of DICE) {
      expect(rollDie(sides, sequence(0))).toBe(1);
    }
  });

  it("hits the highest face for every die in the set", () => {
    for (const { sides } of DICE) {
      const limit = UINT32_RANGE - (UINT32_RANGE % sides);
      expect(rollDie(sides, sequence(limit - 1))).toBe(sides);
    }
  });

  it("stays in range and covers every face over many real rolls", () => {
    const seen = new Set<number>();
    for (let i = 0; i < 5000; i += 1) {
      const value = rollDie(6);
      expect(value).toBeGreaterThanOrEqual(1);
      expect(value).toBeLessThanOrEqual(6);
      seen.add(value);
    }
    expect(seen.size).toBe(6);
  });
});

describe("rollDice", () => {
  it("rolls the requested number of dice from the source in order", () => {
    expect(rollDice(6, 3, sequence(0, 1, 2))).toEqual([1, 2, 3]);
  });

  it("returns an empty set for a zero count", () => {
    expect(rollDice(6, 0)).toEqual([]);
  });
});

describe("dieSpec", () => {
  it("resolves every declared die type", () => {
    for (const die of DICE) {
      expect(dieSpec(die.type)).toBe(die);
    }
  });

  it("throws for a type outside the set", () => {
    expect(() => dieSpec("d7" as never)).toThrow("unknown die");
  });
});

describe("isDieType", () => {
  it("accepts the polyhedral set", () => {
    expect(isDieType("d4")).toBe(true);
    expect(isDieType("d100")).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isDieType("d7")).toBe(false);
    expect(isDieType(20)).toBe(false);
    expect(isDieType(null)).toBe(false);
  });
});
