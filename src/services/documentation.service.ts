import { documentationRepository } from '@/repositories/documentation.repository';
import { projectRepository } from '@/repositories/project.repository';
import { PublicDocumentationDTO } from '@/types/public.types';
import { slugify } from '../lib/utils';
import { prisma } from '@/lib/prisma';

export const documentationService = {
  async getPublicDocumentation(projectSlug: string, pageSlug: string, versionName?: string | null): Promise<PublicDocumentationDTO | null> {
    try {
      // 1. Get Project
      const project = await projectRepository.findBySlug(projectSlug);
      if (!project) return null;

      // 2. Get Version (Requested by Name or Latest Published)
      let version;
      if (versionName) {
        version = await prisma.docVersion.findFirst({
          where: { 
            projectId: project.id,
            version: versionName 
          },
        });
      } else {
        version = await prisma.docVersion.findFirst({
          where: { projectId: project.id, status: 'published' },
          orderBy: { createdAt: 'desc' },
        });
      }

      if (!version) return null;

      // 3. Get Full Structure for Sidebar
      const structure = await documentationRepository.getPageStructure(version.id);

      // 4. Get Current Page Content
      const currentPage = await documentationRepository.getPublicPageBySlug(version.id, pageSlug);

      // 5. Get All Published Versions for Switcher
      const allVersions = await prisma.docVersion.findMany({
        where: { projectId: project.id, status: 'published', deletedAt: null },
        orderBy: { createdAt: 'desc' },
        select: { id: true, version: true, createdAt: true }
      });

      return {
        project: {
          id: project.id,
          name: project.name,
          slug: project.slug,
          description: project.description
        },
        version: {
          id: version.id,
          version: version.version,
          status: version.status
        },
        structure,
        currentPage: currentPage ? {
          id: currentPage.id,
          title: currentPage.title,
          slug: currentPage.slug,
          content: currentPage.content,
          updatedAt: currentPage.updatedAt,
          metaDescription: currentPage.metaDescription
        } : null,
        allVersions
      };
    } catch (error) {
      console.error('[DocumentationService.getPublicDocumentation] Error:', error);
      throw error;
    }
  },

  async getEditorInitialData(projectId: string, requestedVersion?: string) {
    // 1. Get current version
    let version;
    if (requestedVersion && requestedVersion !== 'undefined') {
      version = await documentationRepository.getVersionById(requestedVersion);
    } else {
      version = await documentationRepository.getLatestVersion(projectId);
    }

    if (!version) return null;

    // 2. Get structure
    const structure = await documentationRepository.getPageStructure(version.id);
    
    // 3. Get all versions for switcher
    const allVersions = await documentationRepository.getVersionsByProject(projectId);

    return {
      currentVersion: version,
      allVersions,
      structure,
    };
  },

  async createNewPage(data: {
    projectId: string;
    versionId: string;
    sectionId: string;
    userId: string;
    title: string;
  }) {
    const slug = slugify(data.title);

    // Get current max sort order for this section
    const structure = await documentationRepository.getPageStructure(data.versionId);
    const section = structure.find(s => s.id === data.sectionId);
    const nextSortOrder = (section?.pageVersions.length || 0) + 1;

    return await documentationRepository.createPage({
      ...data,
      authorId: data.userId,
      slug,
      sortOrder: nextSortOrder,
    });
  },

  async updatePageContent(pageId: string, versionId: string, content: string) {
    return await documentationRepository.updatePageContent(pageId, versionId, { content });
  },

  async createNewSection(versionId: string, title: string) {
    const slug = slugify(title);

    const sections = await documentationRepository.getSectionsByVersion(versionId);
    const nextSortOrder = sections.length + 1;

    return await documentationRepository.createSection({
      versionId,
      title,
      slug,
      sortOrder: nextSortOrder,
    });
  }
};
