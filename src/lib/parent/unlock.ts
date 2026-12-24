/** The short-lived proof that the parent typed the PIN: "expiry.signature". */
import { createHmac, timingSafeEqual } from "node:crypto";

export const UNLOCK_MS = 5 * 60_000;

const sign = (parentId: string, expires: number, key: string) =>
  createHmac("sha256", key).update(`unlock:${parentId}:${expires}`).digest("base64url");

export function issueUnlock(parentId: string, now: number, key: string): string {
  const expires = now + UNLOCK_MS;
  return `${expires}.${sign(parentId, expires, key)}`;
}

export function readUnlock(
  token: string | undefined,
  parentId: string,
  now: number,
  key: string,
): boolean {
  const [expires, signature] = token?.split(".") ?? [];
  if (!expires || !signature || !(Number(expires) > now)) return false;
  const expected = Buffer.from(sign(parentId, Number(expires), key));
  const actual = Buffer.from(signature);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
