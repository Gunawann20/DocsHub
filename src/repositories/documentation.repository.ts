import { prisma } from '@/lib/prisma';
import { DocVersion, DocSection, DocPage, DocPageVersion } from '@prisma/client';

export const documentationRepository = {
  // --- Version Methods ---
  async getVersionsByProject(projectId: string) {
    return prisma.docVersion.findMany({
      where: { projectId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getVersionById(id: string) {
    return prisma.docVersion.findUnique({
      where: { id },
    });
  },

  async getLatestVersion(projectId: string) {
    return prisma.docVersion.findFirst({
      where: { projectId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
    });
  },

  // --- Section Methods ---
  async getSectionsByVersion(versionId: string) {
    return prisma.docSection.findMany({
      where: { versionId, deletedAt: null },
      orderBy: { sortOrder: 'asc' },
      include: {
        pages: true, // This gets raw pages
      }
    });
  },

  async createSection(data: { versionId: string; title: string; slug: string; sortOrder: number }) {
    return prisma.docSection.create({
      data,
    });
  },

  async updateSection(id: string, data: { title: string }) {
    return prisma.docSection.update({
      where: { id },
      data,
    });
  },

  async deleteSection(id: string) {
    return prisma.docSection.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  },

  // --- Page & Content Methods ---
  async getPageStructure(versionId: string) {
    return prisma.docSection.findMany({
      where: { versionId, deletedAt: null },
      orderBy: { sortOrder: 'asc' },
      include: {
        pageVersions: {
          where: { versionId },
          orderBy: { sortOrder: 'asc' },
          select: {
            id: true,
            pageId: true,
            versionId: true,
            title: true,
            slug: true,
            sortOrder: true,
            // content is excluded here for performance
          }
        }
      }
    });
  },

  async getPageContent(pageId: string, versionId: string) {
    return prisma.docPageVersion.findUnique({
      where: {
        pageId_versionId: { pageId, versionId }
      },
    });
  },

  async updatePageContent(pageId: string, versionId: string, data: { content?: string; title?: string; slug?: string }) {
    // 1. Check if it exists
    const exists = await prisma.docPageVersion.findUnique({
      where: { pageId_versionId: { pageId, versionId } }
    });

    if (!exists) {
      console.warn(`[REPO] No DocPageVersion found for pageId: ${pageId}, versionId: ${versionId}`);
      throw { code: 'P2025', message: 'Record not found' };
    }

    // 2. Perform update
    return prisma.docPageVersion.update({
      where: {
        pageId_versionId: { pageId, versionId }
      },
      data,
    });
  },

  async createPage(data: {
    projectId: string;
    versionId: string;
    sectionId: string;
    authorId: string;
    title: string;
    slug: string;
    sortOrder: number;
    content?: string;
  }) {
    return prisma.$transaction(async (tx) => {
      // 1. Create the base page record
      const page = await tx.docPage.create({
        data: {
          projectId: data.projectId,
          authorId: data.authorId,
          sectionId: data.sectionId,
        }
      });

      // 2. Create the first version record for this page
      const pageVersion = await tx.docPageVersion.create({
        data: {
          pageId: page.id,
          versionId: data.versionId,
          editorId: data.authorId,
          sectionId: data.sectionId,
          title: data.title,
          slug: data.slug,
          sortOrder: data.sortOrder,
          content: data.content || '',
        }
      });

      return { page, pageVersion };
    });
  },

  async deletePage(id: string) {
    return prisma.docPage.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  },

  async getPublicPageBySlug(versionId: string, slug: string) {
    return prisma.docPageVersion.findFirst({
      where: { versionId, slug },
    });
  }
};
