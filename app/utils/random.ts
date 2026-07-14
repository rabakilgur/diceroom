const UINT32_RANGE = 0x100000000;

export function cryptoUint32(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0]!;
}

// modulo alone would skew results toward low faces; resample anything above
// the largest multiple of the bound that fits in 32 bits
export function randomInt(maxExclusive: number, uint32: () => number = cryptoUint32): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive < 1 || maxExclusive > UINT32_RANGE) {
    throw new RangeError(`randomInt: bound out of range: ${maxExclusive}`);
  }
  const limit = UINT32_RANGE - (UINT32_RANGE % maxExclusive);
  let value = uint32();
  while (value >= limit) {
    value = uint32();
  }
  return value % maxExclusive;
}
