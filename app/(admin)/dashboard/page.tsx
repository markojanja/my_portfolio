import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Inbox, Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { requireSession } from "@/lib/sessions";
import { getMessagesCount } from "@/lib/admin/queries/messages";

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
        {/* Inbox: the main thing to check when I sign in */}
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

          {/* TODO(you): list the latest NEW messages here; keep this as the empty state */}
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
        </section>

        {/* Projects: quick numbers and the one action I use most */}
        <section
          aria-labelledby="projects-title"
          className="flex flex-col gap-6 lg:border-l lg:border-border lg:pl-10"
        >
          <h2 id="projects-title" className="text-lg font-bold">
            Projects
          </h2>

          {/* TODO(you): real counts */}
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="text-sm text-muted-foreground">
                On the home page
              </dt>
              <dd className="mt-1 text-4xl font-bold tracking-tight tabular-nums">
                0
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Total</dt>
              <dd className="mt-1 text-4xl font-bold tracking-tight tabular-nums">
                0
              </dd>
            </div>
          </dl>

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
