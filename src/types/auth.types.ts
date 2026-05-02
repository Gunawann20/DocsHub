import 'next-auth';
import 'next-auth/jwt';
import { UserRole } from '@prisma/client';

export interface AuthUserDTO {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface LoginCredentialsDTO {
  email: string;
  password: string;
}

declare module 'next-auth' {
  interface Session {
    user: AuthUserDTO;
  }

  interface User extends AuthUserDTO {}
}

declare module 'next-auth/jwt' {
  interface JWT extends AuthUserDTO {}
}
