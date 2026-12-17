import { cacheLife, cacheTag } from "next/cache";
import { Prisma } from "../generated/prisma/client";
import { prisma } from "@/lib/prisma";

const skillSelect = {
  slug: true,
  name: true,
  icon: true,
  category: true,
} satisfies Prisma.SkillSelect;

export type Skill = Prisma.SkillGetPayload<{
  select: typeof skillSelect;
}>;

export async function getSkills() {
  "use cache";
  cacheLife("hours");
  cacheTag("skills");

  return prisma.skill.findMany({
    select: skillSelect,
    orderBy: { sortOrder: "asc" },
  });
}
