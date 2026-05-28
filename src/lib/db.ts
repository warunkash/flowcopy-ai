import path from "node:path";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function createPrismaClient() {
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  const tursoToken = process.env.TURSO_AUTH_TOKEN;

  let adapter: PrismaLibSql;

  if (tursoUrl) {
    // Production: Turso cloud database
    adapter = new PrismaLibSql({
      url: tursoUrl,
      authToken: tursoToken,
    });
  } else {
    // Development: local SQLite file
    const dbPath = path.join(process.cwd(), "prisma", "dev.db").replace(/\\/g, "/");
    adapter = new PrismaLibSql({ url: `file:${dbPath}` });
  }

  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
