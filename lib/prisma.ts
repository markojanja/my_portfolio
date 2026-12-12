import "server-only";

import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "./generated/prisma/client";

// Pooled string — the app runs as many short-lived serverless functions,
// and the pooler keeps them from exhausting Postgres connections.
// (DATABASE_URL is the direct one, used only by Prisma migrations.)
const connectionString = process.env.DATABASE_URL_POOLED;
if (!connectionString) throw new Error("DATABASE_URL_POOLED is not set");

const adapter = new PrismaNeon({ connectionString });

// Dev hot reload re-runs this module; caching on globalThis keeps it to
// one client instead of opening new connections on every save.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
