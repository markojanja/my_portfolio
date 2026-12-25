import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { LINKS } from "@/lib/nav";
import { MobileNav } from "./mobile-nav";
import { FileText } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getCv } from "@/lib/queries/cv";

export async function SiteHeader() {
  const cv = await getCv();
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="page-container flex items-center justify-between py-5.5"
      >
        <Link
          href="/"
          className="rounded-sm text-lg font-extrabold tracking-[-0.02em]"
        >
          marko<span className="text-primary">.</span>janjic
        </Link>

        <ul className="flex items-center gap-2.5 md:gap-7">
          {LINKS.map((link) => (
            <li key={link.href} className="hidden md:block">
              <Link
                href={link.href}
                className="rounded-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
          {cv ? (
            <li>
              <a
                href="/cv"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: "pill-sm" })}
              >
                <FileText aria-hidden="true" className="size-4.5" />
                <span>
                  <span className="max-md:sr-only">View my </span>CV
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ) : null}
          <li>
            <ThemeToggle />
          </li>
          <li className="md:hidden">
            <MobileNav />
          </li>
        </ul>
      </nav>
    </header>
  );
}
