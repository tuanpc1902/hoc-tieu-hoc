import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";

// One client per process, also across dev reloads. PostgreSQL gets its adapter at deploy time.
const store = globalThis as unknown as { prisma?: PrismaClient };

export const db = (store.prisma ??= new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? "file:./dev.db" }),
}));
