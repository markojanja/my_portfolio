import { cacheLife, cacheTag } from "next/cache";
import { Prisma } from "../generated/prisma/client";
import { prisma } from "@/lib/prisma";

const projectCardInclude = {
  skills: { orderBy: { sortOrder: "asc" } },
} satisfies Prisma.ProjectInclude;

export type ProjectCardWithSkills = Prisma.ProjectGetPayload<{
  include: typeof projectCardInclude;
}>;

export async function getFeaturedProjects() {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  return prisma.project.findMany({
    where: {
      featured: true,
    },
    orderBy: {
      sortOrder: "asc",
    },
    include: projectCardInclude,
  });
}
