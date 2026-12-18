import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "./login-form";
import { Suspense } from "react";
import { RedirectIfSignedIn } from "./redirect-if -logged-in";

export const metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  return (
    <main className="relative isolate grid min-h-svh flex-1 place-items-center overflow-hidden px-6 py-16">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      {/* Background: dot grid that fades out toward the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(color-mix(in_oklab,var(--color-primary)_35%,transparent)_1.4px,transparent_1.4px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      {/* Background: soft teal glow behind the card */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-[min(40rem,120vw)] -translate-1/2 rounded-full bg-primary/15 blur-3xl dark:bg-primary/10"
      />

      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-block rounded-sm text-lg font-extrabold tracking-[-0.02em]"
        >
          marko<span className="text-primary">.</span>janjic
        </Link>

        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-panel">
          <div
            aria-hidden="true"
            className="flex items-center gap-2.5 border-b border-panel-border bg-panel p-3.5 font-mono text-sm text-panel-foreground"
          >
            <span className="rounded-md bg-syntax-key px-2 py-1 text-xs font-medium text-panel">
              POST
            </span>
            <div className="min-w-0 flex-1 overflow-hidden rounded-lg border border-panel-border bg-white/5 px-3 py-2.25 whitespace-nowrap">
              <span className="text-panel-muted">mjanjic.com</span>
              <span>/login</span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <h1 className="mb-1.5 text-subtitle">Sign in</h1>
            <p className="mb-7 text-pretty text-muted-foreground">
              This is where I manage the site. Sign-up is turned off.
            </p>

            <LoginForm />
          </div>
        </div>

        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to the site
        </Link>
      </div>
    </main>
  );
}
