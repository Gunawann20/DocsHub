import { activityRepository } from '@/repositories/activity.repository';

export const activityService = {
  async getRecentActivities(limit: number, actorId?: string, excludeUser?: boolean) {
    try {
      return await activityRepository.getRecentActivities(limit, actorId, excludeUser);
    } catch (error) {
      console.error('[ActivityService.getRecentActivities] Error:', error);
      throw error;
    }
  },

  async logActivity(data: any) {
    try {
      return await activityRepository.logActivity(data);
    } catch (error) {
      console.error('[ActivityService.logActivity] Error:', error);
      throw error;
    }
  }
};
