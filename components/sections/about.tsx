import { StackList } from "./stack-list";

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
            My main project is BTCalculator, a task board for a customer support
            team. It has Kanban tickets, rich-text notes, live notifications and
            trading calculators, with separate access for admins, managers and
            support staff. I&apos;ve been building it since January 2025.
          </p>
          <p>
            Most of my apps share the same structure: a PostgreSQL schema, an
            Express API with session or JWT auth and role checks, and a React
            frontend. I validate input on the server with zod or
            express-validator, and I test every endpoint in Postman.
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

      {/* Timeline: full width under both columns. One line runs through
          all four steps; the teal dots mark where each step starts. */}
      <div className="min-w-0 lg:col-span-2">
        <h3 id="timeline-title" className="mb-6 text-lg font-semibold">
          How my projects grew
        </h3>
        <ol
          aria-labelledby="timeline-title"
          className="grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          <li className="relative border-t border-border pt-5 pr-6 before:absolute before:-top-1.25 before:left-0 before:size-2.5 before:rounded-full before:bg-primary">
            <span className="mb-1.5 block text-sm text-muted-foreground">
              2021 to 2022
            </span>
            HTML, CSS and JavaScript. Landing pages, a calculator, Tic-Tac-Toe
            and Etch-a-Sketch.
          </li>
          <li className="relative border-t border-border pt-5 pr-6 before:absolute before:-top-1.25 before:left-0 before:size-2.5 before:rounded-full before:bg-primary">
            <span className="mb-1.5 block text-sm text-muted-foreground">
              2023
            </span>
            Bigger JavaScript apps and React: a CV maker, a memory game and
            Battleship.
          </li>
          <li className="relative border-t border-border pt-5 pr-6 before:absolute before:-top-1.25 before:left-0 before:size-2.5 before:rounded-full before:bg-primary">
            <span className="mb-1.5 block text-sm text-muted-foreground">
              2024
            </span>
            Node, Express and SQL. A message board, the Inventory App and the
            Bookstore.
          </li>
          <li className="relative border-t border-border pt-5 pr-6 before:absolute before:-top-1.25 before:left-0 before:size-2.5 before:rounded-full before:bg-primary">
            <span className="mb-1.5 block text-sm text-muted-foreground">
              2025 to 2026
            </span>
            Prisma and PostgreSQL. File Uploader, then BTCalculator.
          </li>
        </ol>
      </div>
    </section>
  );
}
