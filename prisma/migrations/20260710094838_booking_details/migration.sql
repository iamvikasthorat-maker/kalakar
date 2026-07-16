/*
  Warnings:

  - Added the required column `eventName` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `eventTime` to the `Booking` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Artist" ADD COLUMN     "coverImage" TEXT,
ADD COLUMN     "facebook" TEXT,
ADD COLUMN     "instagram" TEXT,
ADD COLUMN     "languages" TEXT,
ADD COLUMN     "profileImage" TEXT,
ADD COLUMN     "stageName" TEXT,
ADD COLUMN     "website" TEXT,
ADD COLUMN     "youtube" TEXT;

-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "eventName" TEXT NOT NULL,
ADD COLUMN     "eventTime" TEXT NOT NULL,
ADD COLUMN     "specialRequirements" TEXT;
