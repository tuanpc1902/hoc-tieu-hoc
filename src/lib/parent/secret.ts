/** Argon2id hashing for passwords and PINs, using Node's own implementation. */
import { argon2, randomBytes, timingSafeEqual } from "node:crypto";

const COST = { memory: 19456, passes: 2, parallelism: 1, tagLength: 32 };

const derive = (secret: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) => {
    argon2("argon2id", { message: secret, nonce: salt, ...COST }, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });

export async function hashSecret(secret: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await derive(secret, salt);
  return `argon2id$${salt.toString("base64")}$${key.toString("base64")}`;
}

export async function verifySecret(secret: string, stored: string): Promise<boolean> {
  const [kind, salt, key] = stored.split("$");
  if (kind !== "argon2id" || !salt || !key) return false;
  const expected = Buffer.from(key, "base64");
  const actual = await derive(secret, Buffer.from(salt, "base64"));
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
