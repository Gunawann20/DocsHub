import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { AuthUserDTO } from '@/types/auth.types';

/**
 * Server-side helper to get the current authenticated user.
 * Use this in Server Components and Server Actions.
 *
 * @returns The authenticated AuthUserDTO or null if not logged in.
 *
 * @example
 * // In a Server Component:
 * const user = await getCurrentUser();
 * if (!user) redirect('/login');
 */
export async function getCurrentUser(): Promise<AuthUserDTO | null> {
  const session = await getServerSession(authOptions);
  return session?.user ?? null;
}

/**
 * Server-side helper that throws if the user is not authenticated.
 * Use this in Server Actions that require authentication.
 *
 * @throws Error if no session exists.
 */
export async function requireAuth(): Promise<AuthUserDTO> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

/**
 * Require a specific role. Throws if the user doesn't have the required role.
 */
export async function requireRole(
  allowedRoles: Array<'admin' | 'editor' | 'viewer'>,
): Promise<AuthUserDTO> {
  const user = await requireAuth();
  if (!allowedRoles.includes(user.role as 'admin' | 'editor' | 'viewer')) {
    throw new Error('Forbidden');
  }
  return user;
}
