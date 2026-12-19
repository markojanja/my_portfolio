import { Suspense } from "react";
import Link from "next/link";
import { FolderKanban, Pencil, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatMonthYear, toMonthISO } from "@/lib/format-date";
import { getProjects } from "@/lib/admin/queries/projects";

export default function ProjectsPage() {
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-b border-border pb-8">
        <div>
          <h1 className="text-title">Projects</h1>
          <p className="mt-2 text-muted-foreground">
            Projects on the home page come first, in the order visitors see
            them.
          </p>
        </div>
        <Link
          href="/dashboard/projects/new"
          className={buttonVariants({ size: "pill" })}
        >
          <Plus aria-hidden="true" />
          Add a project
        </Link>
      </header>

      <Suspense
        fallback={
          <p role="status" className="py-24 text-center text-muted-foreground">
            Loading projects…
          </p>
        }
      >
        <ProjectList />
      </Suspense>
    </>
  );
}

async function ProjectList() {
  const projects = await getProjects();

  if (projects.length === 0) {
    return (
      <div className="mt-8 grid place-items-center gap-2 rounded-3xl border border-dashed border-border px-6 py-20 text-center">
        <span
          aria-hidden="true"
          className="mb-2 grid size-12 place-items-center rounded-2xl bg-secondary text-primary"
        >
          <FolderKanban className="size-6" />
        </span>
        <p className="font-semibold">No projects yet</p>
        <p className="max-w-[36ch] text-sm text-pretty text-muted-foreground">
          Add your first project to show it on the home page.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
      <Table aria-label="Projects" className="table-fixed">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="h-12 pl-6 text-muted-foreground">
              Project
            </TableHead>
            <TableHead className="hidden h-12 w-56 text-muted-foreground lg:table-cell">
              Built with
            </TableHead>
            <TableHead className="hidden h-12 w-48 text-muted-foreground md:table-cell">
              Dates
            </TableHead>
            <TableHead className="hidden h-12 w-28 text-muted-foreground sm:table-cell">
              Home page
            </TableHead>
            <TableHead className="h-12 w-28 pr-6">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.id}>
              <TableCell className="py-4 pr-4 pl-6">
                <p className="truncate text-base font-bold">{project.name}</p>
                <p className="mt-0.5 truncate text-muted-foreground">
                  {project.excerpt}
                </p>
              </TableCell>
              <TableCell className="hidden truncate py-4 pr-4 text-muted-foreground lg:table-cell">
                {project.skills.map((skill) => skill.name).join(", ")}
              </TableCell>
              <TableCell className="hidden py-4 text-muted-foreground tabular-nums md:table-cell">
                <time dateTime={toMonthISO(project.startedAt)}>
                  {formatMonthYear(project.startedAt)}
                </time>{" "}
                to{" "}
                {project.endedAt ? (
                  <time dateTime={toMonthISO(project.endedAt)}>
                    {formatMonthYear(project.endedAt)}
                  </time>
                ) : (
                  "now"
                )}
              </TableCell>
              <TableCell className="hidden py-4 sm:table-cell">
                <span
                  data-featured={project.featured}
                  className="inline-block rounded-full bg-muted px-2.5 py-0.5 font-medium text-muted-foreground data-[featured=true]:bg-secondary data-[featured=true]:text-secondary-foreground"
                >
                  {project.featured ? "Shown" : "Hidden"}
                </span>
              </TableCell>
              <TableCell className="py-4 pr-6 text-right">
                <Link
                  href={`/dashboard/projects/${project.id}`}
                  aria-label={`Edit ${project.name}`}
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  <Pencil aria-hidden="true" />
                  Edit
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
