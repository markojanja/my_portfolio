import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/dashboard/project-form";
import { getProject } from "@/lib/admin/queries/projects";
import { getSkillOptions } from "@/lib/admin/queries/skills";
import { updateProject } from "../actions";

type Props = { params: Promise<{ id: string }> };

export default function EditProjectPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <p role="status" className="py-24 text-center text-muted-foreground">
          Loading project…
        </p>
      }
    >
      <EditProject params={params} />
    </Suspense>
  );
}

async function EditProject({ params }: Props) {
  const { id } = await params;
  const [project, skills] = await Promise.all([
    getProject(id),
    getSkillOptions(),
  ]);
  if (!project) notFound();

  return (
    <>
      <header className="border-b border-border pb-8">
        <h1 className="text-title text-balance">Edit {project.name}</h1>
      </header>
      <ProjectForm
        action={updateProject.bind(null, project.id)}
        project={project}
        skills={skills}
      />
    </>
  );
}
