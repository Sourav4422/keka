/*
  Warnings:

  - You are about to drop the column `workingMinutes` on the `Attendance` table. All the data in the column will be lost.
  - Made the column `checkInTime` on table `Attendance` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "Attendance_companyMemberId_date_key";

-- AlterTable
ALTER TABLE "Attendance" DROP COLUMN "workingMinutes",
ALTER COLUMN "checkInTime" SET NOT NULL,
ALTER COLUMN "isLate" DROP DEFAULT,
ALTER COLUMN "status" DROP DEFAULT;
