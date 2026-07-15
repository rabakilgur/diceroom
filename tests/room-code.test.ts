import { describe, expect, it } from "vitest";
import {
  generateRoomCode,
  isRoomCode,
  normalizeRoomCode,
  ROOM_CODE_LENGTH,
} from "~/utils/room-code";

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

describe("generateRoomCode", () => {
  it("builds the code from the source in alphabet order", () => {
    expect(generateRoomCode(sequence(0, 1, 2, 3, 4, 5))).toBe("ABCDEF");
  });

  it("reaches the last character of the alphabet", () => {
    expect(generateRoomCode(sequence(30, 30, 30, 30, 30, 30))).toBe("999999");
  });

  it("always produces a valid code", () => {
    for (let i = 0; i < 200; i += 1) {
      expect(isRoomCode(generateRoomCode())).toBe(true);
    }
  });

  it("never contains characters that read ambiguously", () => {
    for (let i = 0; i < 200; i += 1) {
      expect(generateRoomCode()).not.toMatch(/[ILO01]/);
    }
  });
});

describe("normalizeRoomCode", () => {
  it("uppercases and trims", () => {
    expect(normalizeRoomCode("  k7m2pq ")).toBe("K7M2PQ");
  });
});

describe("isRoomCode", () => {
  it("accepts a well-formed code", () => {
    expect(isRoomCode("K7M2PQ")).toBe(true);
  });

  it("rejects wrong lengths", () => {
    expect(isRoomCode("")).toBe(false);
    expect(isRoomCode("K7M2P")).toBe(false);
    expect(isRoomCode("K7M2PQX")).toBe(false);
  });

  it("rejects characters outside the alphabet", () => {
    expect(isRoomCode("K7M2P0")).toBe(false);
    expect(isRoomCode("K7M2PI")).toBe(false);
    expect(isRoomCode("k7m2pq")).toBe(false);
  });

  it("matches the published length", () => {
    expect(generateRoomCode()).toHaveLength(ROOM_CODE_LENGTH);
  });
});
