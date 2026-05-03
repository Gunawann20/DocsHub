import { activityRepository } from '@/repositories/activity.repository';

export const activityService = {
  async getRecentActivities(limit: number) {
    try {
      return await activityRepository.getRecentActivities(limit);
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
