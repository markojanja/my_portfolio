import { Download } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { LINKS } from "@/lib/nav";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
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
          <li>
            <a
              href="/Marko-Janjic-CV.pdf"
              download
              className={buttonVariants({ size: "pill-sm" })}
            >
              <Download aria-hidden="true" className="size-4.5" />
              <span>
                <span className="max-md:sr-only">Download </span>CV
              </span>
            </a>
          </li>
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
