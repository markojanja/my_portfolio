import { Fragment } from "react";
import { SkillIcon } from "@/components/icons/skill-icon";
import { SKILLS, SKILL_CATEGORIES, type SkillCategory } from "@/lib/skills";

const CATEGORY_LABELS: Record<SkillCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  fullstack: "Full stack",
  database: "Database",
  tools: "Tools",
};

const skillEntries = Object.entries(SKILLS);

export function StackList() {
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
              {skillEntries
                .filter(([, skill]) => skill.category === category)
                .map(([slug, skill]) => (
                  <span
                    key={slug}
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
