import { z } from 'zod';

export const CreateProjectSchema = z.object({
  name: z.string().min(3, 'Nama project minimal 3 karakter').max(100, 'Nama project maksimal 100 karakter'),
  slug: z.string().min(3, 'Slug minimal 3 karakter').regex(/^[a-z0-9-]+$/, 'Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung'),
  description: z.string().max(500, 'Deskripsi maksimal 500 karakter').optional().nullable(),
  category: z.string().min(1, 'Kategori harus dipilih'),
  icon: z.string().optional().nullable(),
  isActive: z.boolean().default(true),
});

export const UpdateProjectSchema = CreateProjectSchema.partial();

export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;
export type UpdateProjectInput = z.infer<typeof UpdateProjectSchema>;
