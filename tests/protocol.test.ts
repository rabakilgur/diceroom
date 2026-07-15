import { describe, expect, it } from "vitest";
import { isRollPayload, MAX_DICE_PER_ROLL, MAX_NICK_LENGTH, sanitizeNick } from "~/utils/protocol";

describe("sanitizeNick", () => {
  it("trims surrounding whitespace", () => {
    expect(sanitizeNick("  Morrigan  ")).toBe("Morrigan");
  });

  it("strips control characters", () => {
    expect(sanitizeNick("Mor\u0000rig\u001ban\u007f")).toBe("Morrigan");
  });

  it("clamps to the maximum length", () => {
    expect(sanitizeNick("x".repeat(60))).toHaveLength(MAX_NICK_LENGTH);
  });

  it("returns an empty string for non-strings", () => {
    expect(sanitizeNick(null)).toBe("");
    expect(sanitizeNick(42)).toBe("");
    expect(sanitizeNick({ nick: "Morrigan" })).toBe("");
  });
});

describe("isRollPayload", () => {
  const valid = { die: "d6", results: [4, 2, 6], nick: "Morrigan" };

  it("accepts a well-formed payload", () => {
    expect(isRollPayload(valid)).toBe(true);
    expect(isRollPayload({ die: "d20", results: [20], nick: "" })).toBe(true);
    expect(isRollPayload({ die: "d100", results: [1, 100], nick: "Bram" })).toBe(true);
  });

  it("rejects non-objects", () => {
    expect(isRollPayload(null)).toBe(false);
    expect(isRollPayload("d6")).toBe(false);
    expect(isRollPayload(42)).toBe(false);
  });

  it("rejects unknown dice", () => {
    expect(isRollPayload({ ...valid, die: "d7" })).toBe(false);
    expect(isRollPayload({ ...valid, die: 6 })).toBe(false);
  });

  it("rejects results outside the die's faces", () => {
    expect(isRollPayload({ ...valid, results: [0] })).toBe(false);
    expect(isRollPayload({ ...valid, results: [7] })).toBe(false);
    expect(isRollPayload({ ...valid, results: [3.5] })).toBe(false);
    expect(isRollPayload({ ...valid, results: ["4"] })).toBe(false);
  });

  it("rejects empty or oversized result sets", () => {
    expect(isRollPayload({ ...valid, results: [] })).toBe(false);
    expect(isRollPayload({ ...valid, results: Array(MAX_DICE_PER_ROLL + 1).fill(1) })).toBe(false);
  });

  it("accepts a result set at the exact roll limit", () => {
    expect(isRollPayload({ ...valid, results: Array(MAX_DICE_PER_ROLL).fill(1) })).toBe(true);
  });

  it("rejects a missing or malformed nick", () => {
    expect(isRollPayload({ die: "d6", results: [1] })).toBe(false);
    expect(isRollPayload({ ...valid, nick: 7 })).toBe(false);
  });
});
