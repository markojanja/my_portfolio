export const SKILL_CATEGORIES = [
  "frontend",
  "backend",
  "fullstack",
  "database",
  "tools",
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const SKILLS = {
  html: { name: "HTML", category: "frontend" },
  css: { name: "CSS", category: "frontend" },
  javascript: { name: "JavaScript", category: "frontend" },
  typescript: { name: "TypeScript", category: "frontend" },
  react: { name: "React", category: "frontend" },
  tailwind: { name: "Tailwind", category: "frontend" },
  nextjs: { name: "Next.js", category: "fullstack" },
  nodejs: { name: "Node.js", category: "backend" },
  express: { name: "Express", category: "backend" },
  passport: { name: "Passport", category: "backend" },
  socketio: { name: "Socket.IO", category: "backend" },
  postgresql: { name: "PostgreSQL", category: "database" },
  prisma: { name: "Prisma", category: "database" },
  mongodb: { name: "MongoDB", category: "database" },
  git: { name: "Git", category: "tools" },
  github: { name: "GitHub", category: "tools" },
  postman: { name: "Postman", category: "tools" },
} as const satisfies Record<string, { name: string; category: SkillCategory }>;

export type SkillSlug = keyof typeof SKILLS;
