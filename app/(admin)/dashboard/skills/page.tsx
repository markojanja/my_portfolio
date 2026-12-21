import { Suspense } from "react";
import { Pencil, Plus, Sparkles, Trash2 } from "lucide-react";
import { SkillIcon } from "@/components/icons/skill-icon";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DeleteSkill } from "@/components/dashboard/skill-delete";
import { SkillSheet } from "@/components/dashboard/skill-sheet";
import { createSkill, deleteSkill, updateSkill } from "./actions";

import { getSkillsList } from "@/lib/admin/queries/skills";
import { CATEGORY_LABELS } from "@/lib/skill-categories";

export default function SkillsPage() {
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-b border-border pb-8">
        <div>
          <h1 className="text-title">Skills</h1>
          <p className="mt-2 text-muted-foreground">
            They show up under &quot;What I use&quot; and on your project cards.
          </p>
        </div>
        <SkillSheet action={createSkill} />
      </header>

      <Suspense
        fallback={
          <p role="status" className="py-24 text-center text-muted-foreground">
            Loading skills…
          </p>
        }
      >
        <SkillList />
      </Suspense>
    </>
  );
}

async function SkillList() {
  const skills = await getSkillsList();

  if (skills.length === 0) {
    return (
      <div className="mt-8 grid place-items-center gap-2 rounded-3xl border border-dashed border-border px-6 py-20 text-center">
        <span
          aria-hidden="true"
          className="mb-2 grid size-12 place-items-center rounded-2xl bg-secondary text-primary"
        >
          <Sparkles className="size-6" />
        </span>
        <p className="font-semibold">No skills yet</p>
        <p className="max-w-[36ch] text-sm text-pretty text-muted-foreground">
          Add your first skill to use it on your projects.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
      <Table aria-label="Skills" className="table-fixed">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="h-12 pl-6 text-muted-foreground">
              Skill
            </TableHead>
            <TableHead className="hidden h-12 w-44 text-muted-foreground sm:table-cell">
              Category
            </TableHead>
            <TableHead className="hidden h-12 w-32 text-muted-foreground md:table-cell">
              Projects
            </TableHead>
            <TableHead className="h-12 w-40 pr-6">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {skills.map((skill) => (
            <TableRow key={skill.id}>
              <TableCell className="py-3 pr-4 pl-6">
                <span className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                    <SkillIcon icon={skill.icon} className="size-4.5" />
                  </span>
                  <span className="truncate text-base font-bold">
                    {skill.name}
                  </span>
                </span>
              </TableCell>
              <TableCell className="hidden py-3 text-muted-foreground sm:table-cell">
                {CATEGORY_LABELS[skill.category]}
              </TableCell>
              <TableCell className="hidden py-3 text-muted-foreground tabular-nums md:table-cell">
                {skill._count.projects}
              </TableCell>
              <TableCell className="py-3 pr-6">
                <span className="flex justify-end gap-2">
                  <SkillSheet
                    action={updateSkill.bind(null, skill.id)}
                    skill={skill}
                  />
                  <DeleteSkill
                    name={skill.name}
                    projectCount={skill._count.projects}
                    action={deleteSkill.bind(null, skill.id)}
                  />
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
