import bcrypt from 'bcryptjs';
import { userRepository } from '@/repositories/user.repository';
import { AuthUserDTO, LoginCredentialsDTO } from '@/types/auth.types';
import { validateLoginInput } from '@/schemas/auth.schema';

export const authService = {
  async verifyCredentials(credentials: LoginCredentialsDTO): Promise<AuthUserDTO | null> {
    try {
      const validation = validateLoginInput(credentials);
      if (!validation.success) {
        return null;
      }

      const { email, password } = validation.data;

      const user = await userRepository.findByEmailWithPassword(email);

      const passwordsMatch = await bcrypt.compare(
        password,
        user?.password ?? '$2a$12$invalidhashtopreventtimingattacks00000000000000000000000',
      );

      if (!user || !passwordsMatch) {
        return null;
      }

      const dto: AuthUserDTO = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      };

      return dto;
    } catch (error) {
      console.error('[AuthService.verifyCredentials] Error:', error);
      return null;
    }
  },

  async getUserById(id: string): Promise<AuthUserDTO | null> {
    try {
      return await userRepository.findById(id);
    } catch (error) {
      console.error('[AuthService.getUserById] Error:', error);
      return null;
    }
  },
};
