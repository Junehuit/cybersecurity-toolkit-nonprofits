-- Reference schema for SQLite (aligns with prisma/schema.prisma).
-- Prisma manages migrations in production; this file documents tables for auditors and non-Prisma tooling.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS "Organization" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "externalId" TEXT NOT NULL,
  "name" TEXT,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS "Organization_externalId_key" ON "Organization"("externalId");

CREATE TABLE IF NOT EXISTS "ChecklistCategory" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE UNIQUE INDEX IF NOT EXISTS "ChecklistCategory_slug_key" ON "ChecklistCategory"("slug");

CREATE TABLE IF NOT EXISTS "ChecklistItem" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "categoryId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "rationale" TEXT,
  "order" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "ChecklistItem_categoryId_fkey"
    FOREIGN KEY ("categoryId") REFERENCES "ChecklistCategory"("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "ChecklistItem_categoryId_idx" ON "ChecklistItem"("categoryId");

CREATE TABLE IF NOT EXISTS "ChecklistCompletion" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "organizationId" TEXT NOT NULL,
  "itemId" TEXT NOT NULL,
  "completed" INTEGER NOT NULL DEFAULT 1,
  "updatedAt" DATETIME NOT NULL,
  CONSTRAINT "ChecklistCompletion_organizationId_fkey"
    FOREIGN KEY ("organizationId") REFERENCES "Organization"("id")
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "ChecklistCompletion_itemId_fkey"
    FOREIGN KEY ("itemId") REFERENCES "ChecklistItem"("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS "ChecklistCompletion_organizationId_itemId_key"
  ON "ChecklistCompletion"("organizationId", "itemId");
CREATE INDEX IF NOT EXISTS "ChecklistCompletion_organizationId_idx" ON "ChecklistCompletion"("organizationId");

CREATE TABLE IF NOT EXISTS "Resource" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "title" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "excerpt" TEXT NOT NULL,
  "body" TEXT NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE UNIQUE INDEX IF NOT EXISTS "Resource_slug_key" ON "Resource"("slug");

CREATE TABLE IF NOT EXISTS "AssessmentQuestion" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "prompt" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "AssessmentAnswer" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "questionId" TEXT NOT NULL,
  "label" TEXT NOT NULL,
  "score" INTEGER NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "AssessmentAnswer_questionId_fkey"
    FOREIGN KEY ("questionId") REFERENCES "AssessmentQuestion"("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "AssessmentAnswer_questionId_idx" ON "AssessmentAnswer"("questionId");

CREATE TABLE IF NOT EXISTS "AssessmentResult" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "organizationId" TEXT NOT NULL,
  "totalScore" INTEGER NOT NULL,
  "maxScore" INTEGER NOT NULL,
  "band" TEXT NOT NULL,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AssessmentResult_organizationId_fkey"
    FOREIGN KEY ("organizationId") REFERENCES "Organization"("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "AssessmentResult_organizationId_idx" ON "AssessmentResult"("organizationId");

CREATE TABLE IF NOT EXISTS "PlaybookSection" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "title" TEXT NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS "PlaybookStep" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "sectionId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "detail" TEXT NOT NULL,
  "template" TEXT,
  "order" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "PlaybookStep_sectionId_fkey"
    FOREIGN KEY ("sectionId") REFERENCES "PlaybookSection"("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "PlaybookStep_sectionId_idx" ON "PlaybookStep"("sectionId");

CREATE TABLE IF NOT EXISTS "DueDiligenceItem" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "area" TEXT NOT NULL,
  "item" TEXT NOT NULL,
  "evidenceTip" TEXT,
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS "DueDiligenceItem_area_idx" ON "DueDiligenceItem"("area");
