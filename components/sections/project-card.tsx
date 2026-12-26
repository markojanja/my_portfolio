import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { SkillIcon } from "@/components/icons/skill-icon";
import { Badge } from "@/components/ui/badge";
import type { ProjectCardWithSkills } from "@/lib/queries/projects";
import { formatMonthYear } from "@/lib/format-date";
import { TiltOnScroll } from "./tilt-on-scroll";

export function ProjectCard({ project }: { project: ProjectCardWithSkills }) {
  return (
    <article className="grid items-center gap-9 border-dashed border-border py-10 not-first:border-t lg:grid-cols-[1fr_1.15fr] lg:gap-12">
      <div className="min-w-0">
        <h3 className="mb-1.5 text-subtitle">{project.name}</h3>
        <p className="mb-4 text-lg">{project.excerpt}</p>

        {project.endedAt ? (
          <p className="mb-3.5 text-sm text-muted-foreground">
            <time dateTime={project.startedAt.toISOString().slice(0, 7)}>
              {formatMonthYear(project.startedAt)}
            </time>{" "}
            to{" "}
            <time dateTime={project.endedAt.toISOString().slice(0, 7)}>
              {formatMonthYear(project.endedAt)}
            </time>
          </p>
        ) : (
          <p className="mb-3.5 text-sm text-muted-foreground">In progress</p>
        )}

        <p className="mb-5 max-w-[52ch] text-pretty text-muted-foreground">
          {project.description}
        </p>

        <ul aria-label="Built with" className="mb-5.5 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <Badge
              key={skill.slug}
              variant="secondary"
              render={<li />}
              className="h-auto gap-1.5 px-2.75 py-1 text-sm font-normal [&>svg]:size-3.5!"
            >
              <SkillIcon icon={skill.icon} className="size-3.5" />
              {skill.name}
            </Badge>
          ))}
        </ul>

        <div className="flex flex-wrap gap-5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm font-semibold text-primary underline underline-offset-4 transition-colors hover:decoration-2"
            >
              <ExternalLink aria-hidden="true" className="size-4" />
              Live site
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm font-semibold text-primary underline underline-offset-4 transition-colors hover:decoration-2"
            >
              <SiGithub aria-hidden="true" className="size-4" />
              Code on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground">
              <SiGithub aria-hidden="true" className="size-4" />
              Repo coming soon
            </span>
          )}
        </div>
      </div>

      {/* Browser frame: the screenshot, or a drawn placeholder without one */}
      <TiltOnScroll>
        <div className="flex aspect-16/10.5 flex-col overflow-hidden rounded-3xl border border-border bg-card">
          <div
            aria-hidden="true"
            className="flex shrink-0 gap-1.5 border-b border-border px-3.5 py-3"
          >
            <i className="size-2.25 rounded-full bg-border" />
            <i className="size-2.25 rounded-full bg-border" />
            <i className="size-2.25 rounded-full bg-border" />
          </div>
          {project.imageUrl ? (
            <div className="relative min-h-0 flex-1 overflow-hidden">
              {/* Same image with its bottom edge stretched, so a short
                  screenshot's own page colour fills the rest of the window */}
              <Image
                src={project.imageUrl}
                alt=""
                fill
                sizes="(min-width: 1024px) 1200px, 200vw"
                className="origin-bottom scale-y-[100]"
              />
              {/* sizes asks for about twice the displayed width, so small text
                  in the screenshot stays sharp */}
              <Image
                src={project.imageUrl}
                alt={`Screenshot of ${project.name}`}
                width={1600}
                height={940}
                sizes="(min-width: 1024px) 1200px, 200vw"
                className="relative block h-auto w-full"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="grid min-h-0 flex-1 grid-cols-[1fr_2fr] grid-rows-[auto_1fr_1fr] gap-2.5 p-4.5"
            >
              <div className="row-span-3 rounded-md bg-secondary" />
              <div className="h-9.5 rounded-md bg-primary/85" />
              <div className="rounded-md bg-secondary" />
              <div className="rounded-md bg-secondary" />
            </div>
          )}
        </div>
      </TiltOnScroll>
    </article>
  );
}
