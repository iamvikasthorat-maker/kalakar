/*
  Warnings:

  - A unique constraint covering the columns `[publicId]` on the table `Performance` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `publicId` to the `Performance` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Performance" ADD COLUMN     "fileSize" INTEGER,
ADD COLUMN     "folder" TEXT,
ADD COLUMN     "format" TEXT,
ADD COLUMN     "publicId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Performance_publicId_key" ON "Performance"("publicId");
