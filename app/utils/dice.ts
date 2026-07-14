import { cryptoUint32, randomInt } from "./random";

export const DIE_TYPES = ["d4", "d6", "d8", "d10", "d12", "d20", "d100"] as const;

export type DieType = (typeof DIE_TYPES)[number];

export type DieSpec = {
  type: DieType;
  sides: number;
  icon: string;
};

// game-icons carries no d100 glyph; percentile rolls are read off d10s anyway
export const DICE: readonly DieSpec[] = [
  { type: "d4", sides: 4, icon: "game-icons:d4" },
  { type: "d6", sides: 6, icon: "game-icons:dice-six-faces-six" },
  { type: "d8", sides: 8, icon: "game-icons:dice-eight-faces-eight" },
  { type: "d10", sides: 10, icon: "game-icons:d10" },
  { type: "d12", sides: 12, icon: "game-icons:d12" },
  { type: "d20", sides: 20, icon: "game-icons:dice-twenty-faces-twenty" },
  { type: "d100", sides: 100, icon: "game-icons:d10" },
];

export function isDieType(value: unknown): value is DieType {
  return typeof value === "string" && (DIE_TYPES as readonly string[]).includes(value);
}

export function dieSpec(type: DieType): DieSpec {
  const spec = DICE.find((die) => die.type === type);
  if (!spec) {
    throw new Error(`unknown die: ${type}`);
  }
  return spec;
}

export function rollDie(sides: number, uint32: () => number = cryptoUint32): number {
  return randomInt(sides, uint32) + 1;
}

export function rollDice(
  sides: number,
  count: number,
  uint32: () => number = cryptoUint32,
): number[] {
  return Array.from({ length: count }, () => rollDie(sides, uint32));
}
