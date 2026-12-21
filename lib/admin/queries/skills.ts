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

const skillsListSelect = {
  id: true,
  name: true,
  icon: true,
  category: true,
  _count: { select: { projects: true } },
} satisfies Prisma.SkillSelect;

export type SkillItem = Prisma.SkillGetPayload<{
  select: typeof skillsListSelect;
}>;

export async function getSkillOptions() {
  await requireSession();
  return prisma.skill.findMany({
    select: skillOptionSelect,
    orderBy: { sortOrder: "asc" },
  });
}

export async function getSkillsList() {
  await requireSession();

  return prisma.skill.findMany({
    select: skillsListSelect,
    orderBy: [{ category: "asc" }, { sortOrder: "asc" }],
  });
}
