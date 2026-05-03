/**
 * HELPER UTILS - REFRESHED
 * Converts a string into a URL-friendly slug
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Ganti spasi dengan -
    .replace(/[^\w-]+/g, '')  // Hapus karakter non-word (kecuali -)
    .replace(/--+/g, '-')     // Ganti multiple - dengan single -
    .replace(/^-+/, '')       // Hapus - di awal
    .replace(/-+$/, '');      // Hapus - di akhir
}

/**
 * Formats a date to a readable string
 */
export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
