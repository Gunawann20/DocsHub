import bcrypt from 'bcryptjs';
import { userRepository } from '@/repositories/user.repository';
import { activityRepository } from '@/repositories/activity.repository';
import { UserDTO, CreateUserDTO, UpdateUserDTO } from '@/types/user.types';
import { createUserSchema, updateUserSchema } from '@/schemas/user.schema';

export const userService = {
  async getAllUsers(): Promise<UserDTO[]> {
    try {
      return await userRepository.findAll();
    } catch (error) {
      console.error('[UserService.getAllUsers] Error:', error);
      throw error;
    }
  },

  async createUser(data: CreateUserDTO, actorId?: string) {
    try {
      // 1. Validate DTO
      const validation = createUserSchema.safeParse(data);
      if (!validation.success) {
        throw new Error(validation.error.issues[0].message);
      }

      // 2. Hash Password
      const hashedPassword = await bcrypt.hash(data.password || 'password123', 12);
      
      // 3. Save to Repository
      const user = await userRepository.create({
        ...data,
        password: hashedPassword,
      });

      // 4. Log Activity
      if (actorId) {
        await activityRepository.logActivity({
          actorId,
          action: 'created',
          target: 'user',
          targetId: user.id,
          targetName: user.name,
        });
      }

      return user;
    } catch (error) {
      console.error('[UserService.createUser] Error:', error);
      throw error;
    }
  },

  async updateUser(id: string, data: UpdateUserDTO, actorId?: string) {
    try {
      // 1. Validate DTO
      const validation = updateUserSchema.safeParse(data);
      if (!validation.success) {
        throw new Error(validation.error.issues[0].message);
      }

      // 2. Prepare Update Data
      const { password, ...rest } = data;
      const updateData: any = { ...rest };
      
      if (password) {
        updateData.password = await bcrypt.hash(password, 12);
      }

      // 3. Update in Repository
      const user = await userRepository.update(id, updateData);

      // 4. Log Activity
      if (actorId) {
        await activityRepository.logActivity({
          actorId,
          action: 'updated',
          target: 'user',
          targetId: user.id,
          targetName: user.name,
        });
      }

      return user;
    } catch (error) {
      console.error('[UserService.updateUser] Error:', error);
      throw error;
    }
  },

  async deleteUser(id: string, actorId?: string) {
    try {
      const user = await userRepository.delete(id);

      // Log Activity
      if (actorId) {
        await activityRepository.logActivity({
          actorId,
          action: 'deleted',
          target: 'user',
          targetId: user.id,
          targetName: user.name,
        });
      }

      return user;
    } catch (error) {
      console.error('[UserService.deleteUser] Error:', error);
      throw error;
    }
  }
};
