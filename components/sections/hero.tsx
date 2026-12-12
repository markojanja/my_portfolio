import { Download } from "lucide-react";
import { ApiPanel } from "./api-panel";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="page-container grid items-center gap-9 pt-6 pb-24 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pt-14"
    >
      {/* min-w-0 lets grid columns shrink below their content's width,
          so the panel's long URL can't push the layout wider than the screen */}
      <div className="min-w-0">
        <h1 id="hero-title" className="mb-6 text-display text-balance">
          I build web apps from the database up.
        </h1>
        <p className="mb-8 max-w-[46ch] text-lede text-pretty text-muted-foreground">
          I&apos;m Marko, a full-stack developer in Belgrade. I build the whole
          app: the PostgreSQL schema, the Express API with auth and roles, and
          the React frontend. My latest is a task board with live notifications
          that I built for a customer support team.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5.5 py-3.25 font-semibold text-primary-foreground transition-[filter] hover:brightness-110"
          >
            See my projects
          </a>
          <a
            href="/Marko-Janjic-CV.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-border px-5.5 py-3.25 font-semibold text-foreground transition-colors hover:border-foreground"
          >
            <Download aria-hidden="true" className="size-4.5" />
            Download CV
          </a>
        </div>
      </div>

      <div className="min-w-0">
        <ApiPanel />
      </div>
    </section>
  );
}
