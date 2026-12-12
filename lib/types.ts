import type { SkillSlug } from "./skills";

export type Project = {
  slug: string;
  name: string;
  excerpt: string;
  description: string;
  skills: SkillSlug[];
  repoUrl: string | null;
  liveUrl: string | null;
  imageUrl: string | null;
  startedAt: Date;
  endedAt: Date | null;
  sortOrder: number;
};
