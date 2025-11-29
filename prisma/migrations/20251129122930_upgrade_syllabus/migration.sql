-- AlterTable
ALTER TABLE "Subject" ADD COLUMN "startDate" DATETIME;

-- AlterTable
ALTER TABLE "SyllabusItem" ADD COLUMN "date" DATETIME;
ALTER TABLE "SyllabusItem" ADD COLUMN "room" TEXT;
