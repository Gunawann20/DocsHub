import { projectRepository } from '@/repositories/project.repository';
import { CreateProjectInput, UpdateProjectInput, CreateProjectSchema, UpdateProjectSchema } from '@/schemas/project.schema';
import { prisma } from '@/lib/prisma';
import { ProjectDetailDTO, ProjectListItemDTO, ProjectDTO } from '@/types/project.types';
import { PublicProjectDTO } from '@/types/public.types';

export const projectService = {
  async getAllProjects(): Promise<ProjectListItemDTO[]> {
    try {
      const projects = await projectRepository.findAll();
      return projects as ProjectListItemDTO[];
    } catch (error) {
      console.error('[ProjectService.getAllProjects] Error:', error);
      throw new Error('Gagal mengambil daftar project');
    }
  },

  async getProjectById(id: string): Promise<ProjectDetailDTO> {
    try {
      const project = await projectRepository.findById(id);
      if (!project) throw new Error('Project tidak ditemukan');
      return project as unknown as ProjectDetailDTO;
    } catch (error) {
      console.error('[ProjectService.getProjectById] Error:', error);
      throw error;
    }
  },

  async createProject(data: CreateProjectInput, userId: string): Promise<ProjectDTO> {
    try {
      // 1. Validation
      const validation = CreateProjectSchema.safeParse(data);
      if (!validation.success) {
        throw new Error('Validasi data gagal');
      }

      // 2. Business Logic: Unique Slug Check (Check all, including deleted)
      const existing = await prisma.docProject.findFirst({
        where: { slug: data.slug }
      });
      
      if (existing) {
        throw new Error('Slug sudah digunakan, silakan gunakan slug lain');
      }

      // 3. Transactional Create (Project + Initial Version + Member + Log)
      return await prisma.$transaction(async (tx) => {
        const project = await tx.docProject.create({
          data: {
            name: data.name,
            slug: data.slug,
            description: data.description,
            category: data.category,
            icon: data.icon,
            isActive: data.isActive,
            members: {
              create: {
                userId: userId,
                role: 'owner',
              },
            },
          },
        });

        await tx.docVersion.create({
          data: {
            projectId: project.id,
            version: '1.0.0',
          },
        });

        await tx.activityLog.create({
          data: {
            actorId: userId,
            projectId: project.id,
            action: 'created',
            target: 'project',
            targetId: project.id,
            targetName: project.name,
          },
        });

        return project;
      });
    } catch (error) {
      console.error('[ProjectService.createProject] Error:', error);
      throw error instanceof Error ? error : new Error('Terjadi kesalahan sistem');
    }
  },

  async updateProject(id: string, data: UpdateProjectInput, userId: string): Promise<ProjectDTO> {
    try {
      const validation = UpdateProjectSchema.safeParse(data);
      if (!validation.success) {
        throw new Error('Validasi data gagal');
      }

      const project = await projectRepository.update(id, data);

      await prisma.activityLog.create({
        data: {
          actorId: userId,
          projectId: project.id,
          action: 'updated',
          target: 'project',
          targetId: project.id,
          targetName: project.name,
        },
      });

      return project;
    } catch (error) {
      console.error('[ProjectService.updateProject] Error:', error);
      throw error instanceof Error ? error : new Error('Gagal memperbarui project');
    }
  },

  async deleteProject(id: string, userId: string) {
    try {
      const project = await projectRepository.softDelete(id);

      await prisma.activityLog.create({
        data: {
          actorId: userId,
          projectId: project.id,
          action: 'deleted',
          target: 'project',
          targetId: project.id,
          targetName: project.name,
        },
      });

      return project;
    } catch (error) {
      console.error('[ProjectService.deleteProject] Error:', error);
      throw error instanceof Error ? error : new Error('Gagal menghapus project');
    }
  },

  async getPublicDocumentations(): Promise<PublicProjectDTO[]> {
    try {
      const projects = await projectRepository.findPublicProjects();
      
      return projects.map(project => {
        const latestPublished = project.versions[0];
        const pages = latestPublished?.pageVersions || [];
        
        // The first page is the one with the lowest sortOrder
        const firstPage = pages[0];
        
        return {
          id: project.id,
          title: project.name,
          description: project.description || 'No description available.',
          slug: project.slug,
          icon: project.icon || 'article',
          iconColor: '#2563eb',
          iconBg: '#d0e1fb',
          firstPageSlug: firstPage?.slug || 'introduction',
          latestVersion: latestPublished?.version || '',
          links: pages.slice(0, 3).map(pv => ({
            title: pv.title,
            slug: pv.slug
          }))
        };
      });
    } catch (error) {
      console.error('[ProjectService.getPublicDocumentations] Error:', error);
      throw new Error('Gagal mengambil daftar dokumentasi publik');
    }
  },
};
