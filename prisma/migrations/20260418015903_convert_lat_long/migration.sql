/*
  Warnings:

  - You are about to alter the column `Latitude` on the `Property` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(10,8)`.
  - You are about to alter the column `Longitude` on the `Property` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(11,8)`.

*/
-- AlterTable
ALTER TABLE "Property" ALTER COLUMN "Latitude" DROP DEFAULT,
ALTER COLUMN "Latitude" SET DATA TYPE DECIMAL(10,8),
ALTER COLUMN "Longitude" DROP DEFAULT,
ALTER COLUMN "Longitude" SET DATA TYPE DECIMAL(11,8);
