-- CreateTable
CREATE TABLE "SavedPerformance" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SavedPerformance_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SavedPerformance_performanceId_idx" ON "SavedPerformance"("performanceId");

-- CreateIndex
CREATE INDEX "SavedPerformance_userId_idx" ON "SavedPerformance"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "SavedPerformance_performanceId_userId_key" ON "SavedPerformance"("performanceId", "userId");

-- AddForeignKey
ALTER TABLE "SavedPerformance" ADD CONSTRAINT "SavedPerformance_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SavedPerformance" ADD CONSTRAINT "SavedPerformance_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
