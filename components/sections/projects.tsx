import { ProjectCard } from "./project-card";
import { getFeaturedProjects } from "@/lib/queries/projects";

export async function Projects() {
  const projects = await getFeaturedProjects();
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="page-container border-t border-border py-22"
    >
      <h2 id="projects-title" className="mb-3.5 text-title">
        Projects
      </h2>
      <p className="mb-14 max-w-[54ch] text-pretty text-muted-foreground">
        Each one has its own database, a Node API with logins, and a frontend.
        The code for all of them is on my GitHub.
      </p>

      <div>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
