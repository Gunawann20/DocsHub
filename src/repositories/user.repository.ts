import { prisma } from '@/lib/prisma';
import { AuthUserDTO } from '@/types/auth.types';
import { UserDTO, CreateUserDTO, UpdateUserDTO } from '@/types/user.types';

export const userRepository = {
  async findByEmailWithPassword(email: string) {
    return prisma.user.findUnique({
      where: { email, deletedAt: null },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        role: true,
      },
    });
  },

  async findById(id: string): Promise<AuthUserDTO | null> {
    return prisma.user.findUnique({
      where: { id, deletedAt: null },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });
  },

  async findAll(): Promise<UserDTO[]> {
    return prisma.user.findMany({
      where: { deletedAt: null },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async create(data: CreateUserDTO) {
    return prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: data.password || '',
        role: data.role,
      },
    });
  },

  async update(id: string, data: UpdateUserDTO) {
    return prisma.user.update({
      where: { id },
      data: data as any,
    });
  },

  async delete(id: string) {
    return prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  },
};
