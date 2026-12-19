import "server-only";
import type { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";

const skillOptionSelect = {
  id: true,
  name: true,
} satisfies Prisma.SkillSelect;

export type SkillOption = Prisma.SkillGetPayload<{
  select: typeof skillOptionSelect;
}>;

export async function getSkillOptions() {
  await requireSession();
  return prisma.skill.findMany({
    select: skillOptionSelect,
    orderBy: { sortOrder: "asc" },
  });
}
