import { cryptoUint32, randomInt } from "./random";

// no I, L, O, 0 or 1: codes are meant to be read aloud at the table
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export const ROOM_CODE_LENGTH = 6;

const CODE_PATTERN = new RegExp(`^[${ALPHABET}]{${ROOM_CODE_LENGTH}}$`);

export function generateRoomCode(uint32: () => number = cryptoUint32): string {
  let code = "";
  for (let i = 0; i < ROOM_CODE_LENGTH; i += 1) {
    code += ALPHABET.charAt(randomInt(ALPHABET.length, uint32));
  }
  return code;
}

export function normalizeRoomCode(value: string): string {
  return value.trim().toUpperCase();
}

export function isRoomCode(value: string): boolean {
  return CODE_PATTERN.test(value);
}
