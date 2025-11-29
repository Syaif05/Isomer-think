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
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "FileResource_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "Subject" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "FileResource_syllabusItemId_fkey" FOREIGN KEY ("syllabusItemId") REFERENCES "SyllabusItem" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_FileResource" ("createdAt", "id", "name", "path", "size", "subjectId", "type") SELECT "createdAt", "id", "name", "path", "size", "subjectId", "type" FROM "FileResource";
DROP TABLE "FileResource";
ALTER TABLE "new_FileResource" RENAME TO "FileResource";
CREATE TABLE "new_Task" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'TODO',
    "priority" TEXT NOT NULL DEFAULT 'MEDIUM',
    "deadline" DATETIME,
    "subjectId" TEXT NOT NULL,
    "syllabusItemId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Task_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "Subject" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Task_syllabusItemId_fkey" FOREIGN KEY ("syllabusItemId") REFERENCES "SyllabusItem" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Task" ("createdAt", "deadline", "id", "priority", "status", "subjectId", "title", "updatedAt") SELECT "createdAt", "deadline", "id", "priority", "status", "subjectId", "title", "updatedAt" FROM "Task";
DROP TABLE "Task";
ALTER TABLE "new_Task" RENAME TO "Task";
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;
