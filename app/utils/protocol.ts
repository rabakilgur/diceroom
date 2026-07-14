import { dieSpec, isDieType, type DieType } from "./dice";

export const MAX_NICK_LENGTH = 24;
export const MAX_DICE_PER_ROLL = 10;

export type RollPayload = {
  die: DieType;
  results: number[];
  nick: string;
};

export function sanitizeNick(value: unknown): string {
  if (typeof value !== "string") {
    return "";
  }
  return [...value]
    .filter((char) => char.charCodeAt(0) >= 0x20 && char.charCodeAt(0) !== 0x7f)
    .join("")
    .trim()
    .slice(0, MAX_NICK_LENGTH);
}

// peers are untrusted; anything that fails the shape check is dropped
export function isRollPayload(value: unknown): value is RollPayload {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const { die, results, nick } = value as Record<string, unknown>;
  if (!isDieType(die) || typeof nick !== "string") {
    return false;
  }
  if (!Array.isArray(results) || results.length < 1 || results.length > MAX_DICE_PER_ROLL) {
    return false;
  }
  const { sides } = dieSpec(die);
  return results.every(
    (result) =>
      typeof result === "number" && Number.isInteger(result) && result >= 1 && result <= sides,
  );
}
