-- CreateTable
CREATE TABLE "PerformanceComment" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PerformanceComment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PerformanceComment_performanceId_idx" ON "PerformanceComment"("performanceId");

-- CreateIndex
CREATE INDEX "PerformanceComment_userId_idx" ON "PerformanceComment"("userId");

-- CreateIndex
CREATE INDEX "PerformanceComment_createdAt_idx" ON "PerformanceComment"("createdAt");

-- AddForeignKey
ALTER TABLE "PerformanceComment" ADD CONSTRAINT "PerformanceComment_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PerformanceComment" ADD CONSTRAINT "PerformanceComment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
