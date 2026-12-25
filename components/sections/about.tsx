import { StackList } from "./stack-list";
import { Timeline } from "./timeline";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="page-container grid gap-14 border-t border-border py-22 lg:grid-cols-2 lg:gap-16"
    >
      <div className="min-w-0">
        <h2 id="about-title" className="mb-6 text-title">
          About me
        </h2>
        <div className="max-w-[58ch] space-y-4.5 text-pretty">
          <p>
            Most of my apps grow the same way. I start with the database schema,
            add an Express API with session or JWT auth and role checks, and
            finish with a React frontend. I validate input on the server with
            zod or express-validator, and I test every endpoint in Postman.
          </p>
          <p>
            I want to join a team that ships a real product and reviews each
            other&apos;s code.
          </p>
        </div>
      </div>

      <div className="min-w-0">
        <StackList />
      </div>
      <div className="min-w-0 lg:col-span-2">
        <h3 id="timeline-title" className="mb-6 text-lg font-semibold">
          How my projects grew
        </h3>
        <Timeline />
      </div>
    </section>
  );
}
