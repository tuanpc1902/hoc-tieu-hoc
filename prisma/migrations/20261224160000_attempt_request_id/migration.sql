-- AlterTable
ALTER TABLE "Attempt" ADD COLUMN "requestId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Attempt_childId_requestId_key" ON "Attempt"("childId", "requestId");
