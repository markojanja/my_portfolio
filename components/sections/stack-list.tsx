import { Fragment } from "react";
import { SkillIcon } from "@/components/icons/skill-icon";
import { SkillCategory } from "@/lib/generated/prisma/client";
import { getSkills } from "@/lib/queries/skills";

const SKILL_CATEGORIES = Object.values(SkillCategory);
const CATEGORY_LABELS: Record<SkillCategory, string> = {
  FRONTEND: "Frontend",
  BACKEND: "Backend",
  FULLSTACK: "Full stack",
  DATABASE: "Database",
  TOOLS: "Tools",
};

export async function StackList() {
  const skills = await getSkills();

  return (
    <>
      <h2 id="stack-title" className="mb-6 text-title">
        What I use
      </h2>
      <dl
        aria-labelledby="stack-title"
        className="grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-4.5 sm:grid-cols-[9rem_1fr]"
      >
        {SKILL_CATEGORIES.map((category) => (
          <Fragment key={category}>
            <dt className="text-muted-foreground">
              {CATEGORY_LABELS[category]}
            </dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-2 font-medium">
              {skills
                .filter((skill) => skill.category === category)
                .map((skill) => (
                  <span
                    key={skill.slug}
                    className="inline-flex items-center gap-1.75"
                  >
                    <SkillIcon
                      icon={skill.icon}
                      className="size-4.5 text-primary"
                    />
                    {skill.name}
                  </span>
                ))}
            </dd>
          </Fragment>
        ))}
      </dl>
    </>
  );
}
