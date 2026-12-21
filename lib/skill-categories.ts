import type { SkillCategory } from "@/lib/generated/prisma/client";

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  FRONTEND: "Frontend",
  BACKEND: "Backend",
  FULLSTACK: "Full stack",
  DATABASE: "Database",
  TOOLS: "Tools",
};
