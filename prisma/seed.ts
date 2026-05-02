/**
 * Prisma seed script — creates an initial admin user for development/testing.
 *
 * Usage:
 *   npx prisma db seed
 *
 * Configure in package.json:
 *   "prisma": { "seed": "ts-node --project tsconfig.seed.json prisma/seed.ts" }
 */

import { PrismaClient, UserRole } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import bcrypt from 'bcryptjs';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash('Admin@12345', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@docshub.local' },
    update: {},
    create: {
      name: 'Super Admin',
      email: 'admin@docshub.local',
      password: hashedPassword,
      role: UserRole.admin,
    },
  });

  console.log('✅ Seed complete. Admin user:', admin.email);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
