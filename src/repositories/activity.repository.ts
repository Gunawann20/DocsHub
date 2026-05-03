import { prisma } from '@/lib/prisma';
import { ActivityAction, ActivityTarget } from '@prisma/client';

export class ActivityRepository {
  async getRecentActivities(limit = 10, actorId?: string, excludeUser?: boolean) {
    const where: any = {};
    if (actorId) where.actorId = actorId;
    if (excludeUser) where.target = { not: 'user' };

    return prisma.activityLog.findMany({
      where,
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        actor: {
          select: {
            name: true,
          }
        },
        project: {
          select: {
            name: true,
          }
        }
      }
    });
  }

  async logActivity(data: {
    actorId: string;
    projectId?: string;
    action: ActivityAction;
    target: ActivityTarget;
    targetId: string;
    targetName?: string;
    diff?: any;
    ipAddress?: string;
    userAgent?: string;
  }) {
    return prisma.activityLog.create({
      data
    });
  }
}

export const activityRepository = new ActivityRepository();
