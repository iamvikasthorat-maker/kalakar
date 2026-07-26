/*
  Warnings:

  - You are about to drop the column `imageUrl` on the `Gallery` table. All the data in the column will be lost.
  - Added the required column `mediaUrl` to the `Gallery` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Gallery` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "MediaType" AS ENUM ('IMAGE', 'VIDEO');

-- AlterTable
ALTER TABLE "Gallery" DROP COLUMN "imageUrl",
ADD COLUMN     "caption" TEXT,
ADD COLUMN     "displayOrder" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "isCover" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "mediaType" "MediaType" NOT NULL DEFAULT 'IMAGE',
ADD COLUMN     "mediaUrl" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- CreateIndex
CREATE INDEX "Gallery_artistId_idx" ON "Gallery"("artistId");

-- CreateIndex
CREATE INDEX "Gallery_displayOrder_idx" ON "Gallery"("displayOrder");

-- CreateIndex
CREATE INDEX "Gallery_isCover_idx" ON "Gallery"("isCover");
