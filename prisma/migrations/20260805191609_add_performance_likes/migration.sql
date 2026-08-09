-- CreateTable
CREATE TABLE "PerformanceLike" (
    "id" TEXT NOT NULL,
    "performanceId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PerformanceLike_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PerformanceLike_performanceId_idx" ON "PerformanceLike"("performanceId");

-- CreateIndex
CREATE INDEX "PerformanceLike_userId_idx" ON "PerformanceLike"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "PerformanceLike_performanceId_userId_key" ON "PerformanceLike"("performanceId", "userId");

-- AddForeignKey
ALTER TABLE "PerformanceLike" ADD CONSTRAINT "PerformanceLike_performanceId_fkey" FOREIGN KEY ("performanceId") REFERENCES "Performance"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PerformanceLike" ADD CONSTRAINT "PerformanceLike_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
