import { prisma } from '@/lib/prisma';
import { AuthUserDTO } from '@/types/auth.types';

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
};
