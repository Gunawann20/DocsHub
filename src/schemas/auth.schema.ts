import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string({ error: 'Email wajib diisi.' })
    .min(1, 'Email wajib diisi.')
    .email('Format email tidak valid.'),

  password: z
    .string({ error: 'Password wajib diisi.' })
    .min(1, 'Password wajib diisi.')
    .min(6, 'Password minimal 6 karakter.'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export type LoginValidationResult =
  | { success: true; data: LoginInput }
  | { success: false; errors: Partial<Record<keyof LoginInput, string>> };

export function validateLoginInput(raw: unknown): LoginValidationResult {
  const result = loginSchema.safeParse(raw);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const fieldErrors = result.error.flatten().fieldErrors;
  return {
    success: false,
    errors: {
      email: fieldErrors.email?.[0],
      password: fieldErrors.password?.[0],
    },
  };
}
