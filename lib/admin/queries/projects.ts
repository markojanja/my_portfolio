import "server-only";
import type { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";

const projectSelect = {
  id: true,
  slug: true,
  name: true,
  excerpt: true,
  description: true,
  repoUrl: true,
  liveUrl: true,
  imageUrl: true,
  startedAt: true,
  endedAt: true,
  featured: true,
  skills: {
    select: {
      id: true,
      name: true,
      slug: true,
      icon: true,
    },
    orderBy: {
      sortOrder: "asc",
    },
  },
} satisfies Prisma.ProjectSelect;

export type ProjectItem = Prisma.ProjectGetPayload<{
  select: typeof projectSelect;
}>;

export async function getProjects() {
  await requireSession();

  return prisma.project.findMany({
    select: projectSelect,
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }],
  });
}

export async function getProject(id: string) {
  await requireSession();
  return prisma.project.findUnique({
    where: {
      id,
    },
    select: projectSelect,
  });
}

export async function getFeaturedProjectsCount() {
  await requireSession();

  return prisma.project.count({
    where: {
      featured: true,
    },
  });
}

export async function getProjectsCount() {
  await requireSession();

  return prisma.project.count();
}
