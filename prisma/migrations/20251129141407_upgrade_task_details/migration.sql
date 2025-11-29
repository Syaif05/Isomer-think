-- AlterTable
ALTER TABLE "Task" ADD COLUMN "description" TEXT;
ALTER TABLE "Task" ADD COLUMN "startDate" DATETIME;

-- RedefineTables
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_FileResource" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'FILE',
    "size" INTEGER NOT NULL DEFAULT 0,
    "subjectId" TEXT NOT NULL,
    "syllabusItemId" TEXT,
    "taskId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "FileResource_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "Subject" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "FileResource_syllabusItemId_fkey" FOREIGN KEY ("syllabusItemId") REFERENCES "SyllabusItem" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "FileResource_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_FileResource" ("createdAt", "id", "name", "path", "size", "subjectId", "syllabusItemId", "type") SELECT "createdAt", "id", "name", "path", "size", "subjectId", "syllabusItemId", "type" FROM "FileResource";
DROP TABLE "FileResource";
ALTER TABLE "new_FileResource" RENAME TO "FileResource";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
