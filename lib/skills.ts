export const SKILL_CATEGORIES = [
  "frontend",
  "backend",
  "fullstack",
  "database",
  "tools",
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const SKILLS = {
  html: { name: "HTML", category: "frontend", icon: "SiHtml5" },
  css: { name: "CSS", category: "frontend", icon: "SiCss" },
  javascript: {
    name: "JavaScript",
    category: "frontend",
    icon: "SiJavascript",
  },
  typescript: {
    name: "TypeScript",
    category: "frontend",
    icon: "SiTypescript",
  },
  react: { name: "React", category: "frontend", icon: "SiReact" },
  tailwind: { name: "Tailwind", category: "frontend", icon: "SiTailwindcss" },
  nextjs: { name: "Next.js", category: "fullstack", icon: "SiNextdotjs" },
  nodejs: { name: "Node.js", category: "backend", icon: "SiNodedotjs" },
  express: { name: "Express", category: "backend", icon: "SiExpress" },
  passport: { name: "Passport", category: "backend", icon: "SiPassport" },
  socketio: { name: "Socket.IO", category: "backend", icon: "SiSocketdotio" },
  postgresql: {
    name: "PostgreSQL",
    category: "database",
    icon: "SiPostgresql",
  },
  prisma: { name: "Prisma", category: "database", icon: "SiPrisma" },
  mongodb: { name: "MongoDB", category: "database", icon: "SiMongodb" },
  git: { name: "Git", category: "tools", icon: "SiGit" },
  github: { name: "GitHub", category: "tools", icon: "SiGithub" },
  postman: { name: "Postman", category: "tools", icon: "SiPostman" },
} as const satisfies Record<
  string,
  { name: string; category: SkillCategory; icon: string }
>;

export type SkillSlug = keyof typeof SKILLS;
