/** A throwaway SQLite database built from the real migrations. Tests only. */
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import Database from "better-sqlite3";
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PrismaClient } from "../generated/prisma/client";

export function testDb() {
  const dir = mkdtempSync(join(tmpdir(), "learn-"));
  const file = join(dir, "test.db");
  const sqlite = new Database(file);
  for (const name of readdirSync("prisma/migrations").sort()) {
    if (!name.endsWith(".toml")) {
      sqlite.exec(readFileSync(`prisma/migrations/${name}/migration.sql`, "utf8"));
    }
  }
  sqlite.close();
  const db = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: `file:${file}` }) });
  return {
    db,
    async close() {
      await db.$disconnect();
      rmSync(dir, { recursive: true, force: true });
    },
  };
}
