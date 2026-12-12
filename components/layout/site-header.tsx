import { Download } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  {
    href: "/#projects",
    label: "Projects",
  },
  {
    href: "/#about",
    label: "About",
  },
  {
    href: "/#contact",
    label: "Contact",
  },
];

export function SiteHeader() {
  return (
    <header className="page-container">
      <nav
        aria-label="Main"
        className="flex items-center justify-between py-5.5"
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
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.25 font-semibold text-primary-foreground transition-[filter] hover:brightness-110"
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
        </ul>
      </nav>
    </header>
  );
}
