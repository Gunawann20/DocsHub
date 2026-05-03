import { prisma } from '@/lib/prisma';
import { CreateProjectInput, UpdateProjectInput } from '@/schemas/project.schema';
import { Prisma } from '@prisma/client';

export const projectRepository = {
  async findAll() {
    return prisma.docProject.findMany({
      where: { deletedAt: null },
      include: {
        _count: {
          select: {
            versions: true,
            members: true,
          },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
  },

  async findById(id: string) {
    return prisma.docProject.findFirst({
      where: { id, deletedAt: null },
      include: {
        versions: {
          where: { deletedAt: null },
          orderBy: { createdAt: 'desc' },
        },
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
  },

  async findBySlug(slug: string) {
    return prisma.docProject.findFirst({
      where: { slug, deletedAt: null },
    });
  },

  // Using Prisma input type for data safety
  async create(data: Prisma.DocProjectCreateInput) {
    return prisma.docProject.create({
      data,
    });
  },

  async update(id: string, data: UpdateProjectInput) {
    return prisma.docProject.update({
      where: { id },
      data,
    });
  },

  async softDelete(id: string) {
    return prisma.docProject.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  },

  async findPublicProjects() {
    return prisma.docProject.findMany({
      where: {
        deletedAt: null,
        isActive: true,
        versions: {
          some: {
            status: 'published',
            deletedAt: null
          }
        }
      },
      include: {
        versions: {
          where: { status: 'published', deletedAt: null },
          orderBy: { createdAt: 'desc' },
          take: 1,
          select: {
            version: true,
            pageVersions: {
              where: { parentId: null }, // Just top level pages for links preview
              take: 5,
              orderBy: { sortOrder: 'asc' },
              select: {
                title: true,
                slug: true,
                sortOrder: true
              }
            }
          }
        }
      },
      orderBy: { updatedAt: 'desc' }
    });
  },
};
