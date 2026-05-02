-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('admin', 'editor', 'viewer');

-- CreateEnum
CREATE TYPE "ProjectRole" AS ENUM ('owner', 'editor', 'viewer');

-- CreateEnum
CREATE TYPE "ChangeType" AS ENUM ('added', 'updated', 'removed', 'deprecated');

-- CreateEnum
CREATE TYPE "PageStatus" AS ENUM ('draft', 'review', 'published', 'archived');

-- CreateEnum
CREATE TYPE "ActivityAction" AS ENUM ('created', 'updated', 'deleted', 'restored', 'published', 'archived', 'member_added', 'member_removed', 'member_role_changed');

-- CreateEnum
CREATE TYPE "ActivityTarget" AS ENUM ('project', 'version', 'section', 'page', 'page_version', 'tag', 'member');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocProject" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "DocProject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocProjectMember" (
    "projectId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" "ProjectRole" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DocProjectMember_pkey" PRIMARY KEY ("projectId","userId")
);

-- CreateTable
CREATE TABLE "DocVersion" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "releaseDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "DocVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocSection" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "parentId" TEXT,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "sortOrder" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "DocSection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocPage" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "sectionId" TEXT,
    "status" "PageStatus" NOT NULL DEFAULT 'draft',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "DocPage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocPageVersion" (
    "id" TEXT NOT NULL,
    "pageId" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "editorId" TEXT NOT NULL,
    "inheritedFromId" TEXT,
    "sectionId" TEXT NOT NULL,
    "parentId" TEXT,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "content" TEXT,
    "changeLog" TEXT,
    "metaTitle" TEXT,
    "metaDescription" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DocPageVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocTag" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,

    CONSTRAINT "DocTag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocPageTag" (
    "pageId" TEXT NOT NULL,
    "tagId" TEXT NOT NULL,

    CONSTRAINT "DocPageTag_pkey" PRIMARY KEY ("pageId","tagId")
);

-- CreateTable
CREATE TABLE "DocSearchIndex" (
    "id" TEXT NOT NULL,
    "pageId" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "pageVersionId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "contentIndex" TEXT NOT NULL,
    "indexedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DocSearchIndex_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocChangelog" (
    "id" TEXT NOT NULL,
    "versionId" TEXT NOT NULL,
    "pageId" TEXT,
    "type" "ChangeType" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DocChangelog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActivityLog" (
    "id" TEXT NOT NULL,
    "actorId" TEXT NOT NULL,
    "projectId" TEXT,
    "action" "ActivityAction" NOT NULL,
    "target" "ActivityTarget" NOT NULL,
    "targetId" TEXT NOT NULL,
    "targetName" TEXT,
    "diff" JSONB,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ActivityLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "DocProject_slug_key" ON "DocProject"("slug");

-- CreateIndex
CREATE INDEX "DocVersion_projectId_createdAt_idx" ON "DocVersion"("projectId", "createdAt" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "DocVersion_projectId_version_key" ON "DocVersion"("projectId", "version");

-- CreateIndex
CREATE INDEX "DocSection_versionId_idx" ON "DocSection"("versionId");

-- CreateIndex
CREATE INDEX "DocSection_parentId_idx" ON "DocSection"("parentId");

-- CreateIndex
CREATE UNIQUE INDEX "DocSection_versionId_slug_key" ON "DocSection"("versionId", "slug");

-- CreateIndex
CREATE INDEX "DocPage_projectId_idx" ON "DocPage"("projectId");

-- CreateIndex
CREATE INDEX "DocPage_authorId_idx" ON "DocPage"("authorId");

-- CreateIndex
CREATE INDEX "DocPage_sectionId_idx" ON "DocPage"("sectionId");

-- CreateIndex
CREATE INDEX "DocPageVersion_versionId_idx" ON "DocPageVersion"("versionId");

-- CreateIndex
CREATE INDEX "DocPageVersion_sectionId_idx" ON "DocPageVersion"("sectionId");

-- CreateIndex
CREATE INDEX "DocPageVersion_parentId_idx" ON "DocPageVersion"("parentId");

-- CreateIndex
CREATE UNIQUE INDEX "DocPageVersion_pageId_versionId_key" ON "DocPageVersion"("pageId", "versionId");

-- CreateIndex
CREATE UNIQUE INDEX "DocPageVersion_sectionId_slug_versionId_key" ON "DocPageVersion"("sectionId", "slug", "versionId");

-- CreateIndex
CREATE INDEX "DocTag_projectId_idx" ON "DocTag"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "DocTag_projectId_slug_key" ON "DocTag"("projectId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "DocSearchIndex_pageVersionId_key" ON "DocSearchIndex"("pageVersionId");

-- CreateIndex
CREATE INDEX "DocSearchIndex_versionId_idx" ON "DocSearchIndex"("versionId");

-- CreateIndex
CREATE UNIQUE INDEX "DocSearchIndex_pageId_versionId_key" ON "DocSearchIndex"("pageId", "versionId");

-- CreateIndex
CREATE INDEX "DocChangelog_versionId_idx" ON "DocChangelog"("versionId");

-- CreateIndex
CREATE INDEX "DocChangelog_pageId_idx" ON "DocChangelog"("pageId");

-- CreateIndex
CREATE INDEX "ActivityLog_projectId_createdAt_idx" ON "ActivityLog"("projectId", "createdAt" DESC);

-- CreateIndex
CREATE INDEX "ActivityLog_actorId_idx" ON "ActivityLog"("actorId");

-- CreateIndex
CREATE INDEX "ActivityLog_target_targetId_idx" ON "ActivityLog"("target", "targetId");

-- AddForeignKey
ALTER TABLE "DocProjectMember" ADD CONSTRAINT "DocProjectMember_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "DocProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocProjectMember" ADD CONSTRAINT "DocProjectMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocVersion" ADD CONSTRAINT "DocVersion_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "DocProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocSection" ADD CONSTRAINT "DocSection_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "DocVersion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocSection" ADD CONSTRAINT "DocSection_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "DocSection"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPage" ADD CONSTRAINT "DocPage_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPage" ADD CONSTRAINT "DocPage_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "DocSection"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPageVersion" ADD CONSTRAINT "DocPageVersion_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "DocPage"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPageVersion" ADD CONSTRAINT "DocPageVersion_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "DocVersion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPageVersion" ADD CONSTRAINT "DocPageVersion_editorId_fkey" FOREIGN KEY ("editorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPageVersion" ADD CONSTRAINT "DocPageVersion_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "DocSection"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPageVersion" ADD CONSTRAINT "DocPageVersion_inheritedFromId_fkey" FOREIGN KEY ("inheritedFromId") REFERENCES "DocPageVersion"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPageVersion" ADD CONSTRAINT "DocPageVersion_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "DocPageVersion"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocTag" ADD CONSTRAINT "DocTag_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "DocProject"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPageTag" ADD CONSTRAINT "DocPageTag_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "DocPage"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocPageTag" ADD CONSTRAINT "DocPageTag_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "DocTag"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocSearchIndex" ADD CONSTRAINT "DocSearchIndex_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "DocPage"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocSearchIndex" ADD CONSTRAINT "DocSearchIndex_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "DocVersion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocSearchIndex" ADD CONSTRAINT "DocSearchIndex_pageVersionId_fkey" FOREIGN KEY ("pageVersionId") REFERENCES "DocPageVersion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocChangelog" ADD CONSTRAINT "DocChangelog_versionId_fkey" FOREIGN KEY ("versionId") REFERENCES "DocVersion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocChangelog" ADD CONSTRAINT "DocChangelog_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "DocPage"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActivityLog" ADD CONSTRAINT "ActivityLog_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActivityLog" ADD CONSTRAINT "ActivityLog_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "DocProject"("id") ON DELETE SET NULL ON UPDATE CASCADE;
