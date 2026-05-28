import path from "node:path";
import { defineConfig } from "prisma/config";

const tursoUrl = process.env.TURSO_DATABASE_URL;
const tursoToken = process.env.TURSO_AUTH_TOKEN;

const dbUrl = tursoUrl
  ? tursoUrl
  : `file:${path.join(process.cwd(), "prisma", "dev.db").replace(/\\/g, "/")}`;

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: dbUrl,
    ...(tursoToken ? { authToken: tursoToken } : {}),
  },
});
