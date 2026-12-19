import { Suspense } from "react";
import { ProjectForm } from "@/components/dashboard/project-form";
import { getSkillOptions } from "@/lib/admin/queries/skills";
import { createProject } from "../actions";

export default function page() {
  return (
    <>
      <header className="border-b border-border pb-8">
        <h1 className="text-title text-balance">Add a project</h1>
        <p className="mt-2 text-muted-foreground">
          It stays hidden until you tick &quot;Show on the home page&quot;.
        </p>
      </header>
      <Suspense
        fallback={
          <p role="status" className="py-24 text-center text-muted-foreground">
            Loading form…
          </p>
        }
      >
        <NewProject />
      </Suspense>
    </>
  );
}

async function NewProject() {
  const skills = await getSkillOptions();
  return <ProjectForm action={createProject} skills={skills} />;
}
