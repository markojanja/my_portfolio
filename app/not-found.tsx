import type { Metadata } from "next";
import Link from "next/link";
import { RequestedPath } from "@/components/layout/requested-path";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="page-container grid flex-1 items-center gap-9 py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-24">
        <div className="min-w-0">
          <h1 className="mb-6 text-display text-balance">
            This page doesn&apos;t exist.
          </h1>
          <p className="mb-8 max-w-[46ch] text-lede text-pretty text-muted-foreground">
            The link may be old, or there may be a typo in the address. You can
            find my projects and contact form on the home page.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className={buttonVariants({ size: "pill" })}>
              Go to the home page
            </Link>
            <Link
              href="/#projects"
              className={buttonVariants({ variant: "outline", size: "pill" })}
            >
              See my projects
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="min-w-0 overflow-hidden rounded-3xl border border-panel-border bg-panel font-mono text-sm text-panel-foreground shadow-panel scheme-dark"
        >
          <div className="flex items-center gap-2.5 p-3.5">
            <span className="rounded-md bg-syntax-key px-2 py-1 text-xs font-medium text-panel">
              GET
            </span>
            <div className="min-w-0 flex-1 truncate rounded-lg border border-panel-border bg-white/5 px-3 py-2.25">
              <span className="text-panel-muted">mjanjic.com</span>
              <RequestedPath />
            </div>
          </div>

          <div className="border-y border-panel-border px-3.5 py-2.5 text-[0.8rem] text-syntax-boolean">
            404 Not Found
          </div>

          <div className="code-lines overflow-hidden py-4">
            <span className="text-panel-muted">{"{"}</span>
            <span>
              {"  "}
              <span className="text-syntax-key">&quot;error&quot;</span>
              <span className="text-panel-muted">: </span>
              <span className="text-syntax-string">
                &quot;Page not found&quot;
              </span>
              <span className="text-panel-muted">,</span>
            </span>
            <span>
              {"  "}
              <span className="text-syntax-key">&quot;try&quot;</span>
              <span className="text-panel-muted">: </span>
              <span className="text-syntax-string">&quot;/&quot;</span>
            </span>
            <span className="text-panel-muted">{"}"}</span>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
