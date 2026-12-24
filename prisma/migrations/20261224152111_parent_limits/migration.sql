-- AlterTable
ALTER TABLE "DailyUsage" ADD COLUMN "graceExerciseId" TEXT;
ALTER TABLE "DailyUsage" ADD COLUMN "lastTickAt" DATETIME;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Parent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "pinHash" TEXT NOT NULL,
    "pinFailures" INTEGER NOT NULL DEFAULT 0,
    "pinLockedUntil" DATETIME,
    "loginFailures" INTEGER NOT NULL DEFAULT 0,
    "loginLockedUntil" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Parent" ("createdAt", "email", "id", "passwordHash", "pinFailures", "pinHash", "pinLockedUntil") SELECT "createdAt", "email", "id", "passwordHash", "pinFailures", "pinHash", "pinLockedUntil" FROM "Parent";
DROP TABLE "Parent";
ALTER TABLE "new_Parent" RENAME TO "Parent";
CREATE UNIQUE INDEX "Parent_email_key" ON "Parent"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
