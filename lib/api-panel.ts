import { getFeaturedProjects } from "./queries/projects";
import { getSkills } from "./queries/skills";
import { getAvailability } from "./queries/availability";
import { SkillCategory } from "./generated/prisma/client";

export const ENDPOINTS = ["/me", "/projects", "/stack"] as const;
export type Endpoint = (typeof ENDPOINTS)[number];

export async function getApiResponses(): Promise<Record<Endpoint, unknown>> {
  const [projects, skills, availability] = await Promise.all([
    getFeaturedProjects(),
    getSkills(),
    getAvailability(),
  ]);
  const isOpen = availability?.status === "OPEN_TO_WORK";
  return {
    "/me": {
      name: "Marko Janjic",
      role: "Full-stack developer",
      location: "Belgrade, Serbia",
      public_repos: 29,
      open_to_work: isOpen,
      availability: isOpen ? availability.message : null,
      github: "github.com/markojanja",
    },
    "/projects": projects.map((project) => {
      const start = project.startedAt.getUTCFullYear();
      const end = project.endedAt ? project.endedAt.getUTCFullYear() : "now";
      return {
        name: project.name,
        stack: project.skills.map((skill) => skill.name),
        years: start === end ? `${start}` : `${start}–${end}`,
        live: project.liveUrl,
      };
    }),
    "/stack": Object.fromEntries(
      Object.values(SkillCategory).map((category) => [
        category.toLowerCase(),
        skills
          .filter((skill) => skill.category === category)
          .map((skill) => skill.name),
      ]),
    ),
  };
}

export type Token = {
  text: string;
  kind: "key" | "string" | "number" | "boolean" | "punct";
};

// One line of pretty-printed JSON: indent, optional "key": , value, optional comma
const LINE = /^(\s*)(?:("(?:[^"\\]|\\.)*"): )?(.*?)(,?)$/;

function kindOf(value: string): Token["kind"] {
  if (value.startsWith('"')) return "string";
  if (value === "true" || value === "false" || value === "null")
    return "boolean";
  if (/^-?\d/.test(value)) return "number";
  return "punct"; // { } [ ] and friends
}

export function toLines(value: unknown): Token[][] {
  return JSON.stringify(value, null, 2)
    .split("\n")
    .map((line) => {
      const [, indent = "", key, rest = "", comma = ""] = LINE.exec(line) ?? [];
      const tokens: Token[] = [{ text: indent, kind: "punct" }];
      if (key)
        tokens.push({ text: key, kind: "key" }, { text: ": ", kind: "punct" });
      tokens.push(
        { text: rest, kind: kindOf(rest) },
        { text: comma, kind: "punct" },
      );
      return tokens.filter((token) => token.text);
    });
}

export function formatSize(value: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(value)).length;
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`;
}
