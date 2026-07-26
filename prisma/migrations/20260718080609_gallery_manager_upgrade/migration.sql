/*
  Warnings:

  - A unique constraint covering the columns `[publicId]` on the table `Gallery` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `publicId` to the `Gallery` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Gallery" ADD COLUMN     "duration" DOUBLE PRECISION,
ADD COLUMN     "fileSize" INTEGER,
ADD COLUMN     "folder" TEXT,
ADD COLUMN     "format" TEXT,
ADD COLUMN     "height" INTEGER,
ADD COLUMN     "publicId" TEXT NOT NULL,
ADD COLUMN     "thumbnailUrl" TEXT,
ADD COLUMN     "width" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "Gallery_publicId_key" ON "Gallery"("publicId");

-- CreateIndex
CREATE INDEX "Gallery_mediaType_idx" ON "Gallery"("mediaType");
