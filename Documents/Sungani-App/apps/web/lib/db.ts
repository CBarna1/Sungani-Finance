import { PrismaClient } from '@prisma/client';

// Avoid instantiating Prisma Client in every API route
declare global {
  var prisma: PrismaClient | undefined;
}

export const db = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalThis.prisma = db;

export default db;
