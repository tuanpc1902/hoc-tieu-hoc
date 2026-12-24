/** Parent accounts, and the lock that slows down guessing. */
import { Prisma, type PrismaClient } from "../../generated/prisma/client";
import { hashSecret, verifySecret } from "./secret";

const MAX_TRIES = 5;
const LOCK_MS = 60_000;

export const normaliseEmail = (email: string) => email.trim().toLowerCase();

/** Returns the new parent's id, or null when the email is taken. */
export async function register(
  db: PrismaClient,
  { email, password, pin }: { email: string; password: string; pin: string },
): Promise<string | null> {
  try {
    const parent = await db.parent.create({
      data: {
        email: normaliseEmail(email),
        passwordHash: await hashSecret(password),
        pinHash: await hashSecret(pin),
      },
    });
    return parent.id;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return null;
    }
    throw error;
  }
}

const fields = {
  pin: { hash: "pinHash", tries: "pinFailures", until: "pinLockedUntil" },
  password: { hash: "passwordHash", tries: "loginFailures", until: "loginLockedUntil" },
} as const;

export type Check = "ok" | "wrong" | "locked";

export async function checkSecret(
  db: PrismaClient,
  parentId: string,
  kind: keyof typeof fields,
  secret: string,
  now: Date,
): Promise<Check> {
  const { hash, tries, until } = fields[kind];
  const where = { id: parentId };
  const before = await db.parent.findUnique({ where });
  if (!before) return "wrong";
  if (before[until] && before[until] > now) return "locked";

  // Count the try before checking it, so parallel guesses cannot all slip through.
  const parent = await db.parent.update({ where, data: { [tries]: { increment: 1 } } });
  if (parent[tries] > MAX_TRIES || (parent[until] && parent[until] > now)) return "locked";

  if (await verifySecret(secret, parent[hash])) {
    await db.parent.update({ where, data: { [tries]: 0, [until]: null } });
    return "ok";
  }
  if (parent[tries] === MAX_TRIES) {
    await db.parent.update({
      where,
      data: { [tries]: 0, [until]: new Date(now.getTime() + LOCK_MS) },
    });
  }
  return "wrong";
}

export async function setPin(db: PrismaClient, parentId: string, pin: string) {
  await db.parent.update({
    where: { id: parentId },
    data: { pinHash: await hashSecret(pin), pinFailures: 0, pinLockedUntil: null },
  });
}
