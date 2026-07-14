export const MAX_NICK_LENGTH = 24;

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
