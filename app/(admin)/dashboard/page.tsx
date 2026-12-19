import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Inbox, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { requireSession } from "@/lib/sessions";
import {
  getLatestMessages,
  getMessagesCount,
} from "@/lib/admin/queries/messages";
import {
  getFeaturedProjectsCount,
  getProjectsCount,
} from "@/lib/admin/queries/projects";

const receivedOn = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "Europe/Belgrade",
});

export default async function Dashboard() {
  const session = await requireSession();

  return (
    <>
      <header className="mb-10 border-b border-border pb-8">
        <h1 className="text-title">Overview</h1>
        <p className="mt-2 text-muted-foreground">
          Signed in as {session.user.name}.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
        <section
          aria-labelledby="inbox-title"
          className="overflow-hidden rounded-3xl border border-border bg-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
            <h2
              id="inbox-title"
              className="flex items-center gap-2.5 text-lg font-bold"
            >
              <Inbox aria-hidden="true" className="size-5 text-primary" />
              Messages
              <Suspense fallback={null}>
                <NewMessageCount />
              </Suspense>
            </h2>
            <Link
              href="/dashboard/messages"
              className="inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Open inbox
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <Suspense
            fallback={
              <p
                role="status"
                className="px-6 py-16 text-center text-muted-foreground"
              >
                Loading messages…
              </p>
            }
          >
            <LatestMessages />
          </Suspense>
        </section>

        <section
          aria-labelledby="projects-title"
          className="flex flex-col gap-6 lg:border-l lg:border-border lg:pl-10"
        >
          <h2 id="projects-title" className="text-lg font-bold">
            Projects
          </h2>
          <Suspense fallback={<div className="h-16" />}>
            <ProjectCount />
          </Suspense>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/dashboard/projects/new"
              className={buttonVariants({ size: "pill" })}
            >
              <Plus aria-hidden="true" className="size-4" />
              Add a project
            </Link>
            <Link
              href="/dashboard/projects"
              className={buttonVariants({ variant: "outline", size: "pill" })}
            >
              Manage
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

async function NewMessageCount() {
  const count = await getMessagesCount();

  return (
    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-sm font-semibold text-secondary-foreground">
      {count} new
    </span>
  );
}

async function LatestMessages() {
  const messages = await getLatestMessages();

  if (messages.length === 0) {
    return (
      <div className="grid place-items-center gap-2 px-6 py-16 text-center">
        <span
          aria-hidden="true"
          className="mb-2 grid size-12 place-items-center rounded-2xl bg-secondary text-primary"
        >
          <Inbox className="size-6" />
        </span>
        <p className="font-semibold">No new messages</p>
        <p className="max-w-[36ch] text-sm text-pretty text-muted-foreground">
          When someone sends the contact form, the message shows up here.
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-border">
      {messages.map((message) => (
        <li key={message.id}>
          <Link
            href="/dashboard/messages"
            className="block px-6 py-5 transition-colors outline-none hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
          >
            <span className="flex items-baseline justify-between gap-4">
              <span className="truncate font-bold">{message.name}</span>
              <time
                dateTime={message.createdAt.toISOString()}
                className="shrink-0 text-sm text-muted-foreground tabular-nums"
              >
                {receivedOn.format(message.createdAt)}
              </time>
            </span>
            <span className="mt-1 line-clamp-2 text-sm wrap-break-word text-muted-foreground">
              {message.body}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function ProjectCount() {
  const [total, featured] = await Promise.all([
    getProjectsCount(),
    getFeaturedProjectsCount(),
  ]);
  return (
    <dl className="grid grid-cols-2 gap-6">
      <div>
        <dt className="text-sm text-muted-foreground">On the home page</dt>
        <dd className="mt-1 text-4xl font-bold tracking-tight tabular-nums">
          {featured}
        </dd>
      </div>
      <div>
        <dt className="text-sm text-muted-foreground">Total</dt>
        <dd className="mt-1 text-4xl font-bold tracking-tight tabular-nums">
          {total}
        </dd>
      </div>
    </dl>
  );
}
