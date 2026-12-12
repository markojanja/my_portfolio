import { FileText } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

export function SiteFooter() {
  return (
    <footer className="page-container flex flex-wrap items-center justify-between gap-3 border-t border-border py-10 text-sm text-muted-foreground">
      <p>Marko Janjic</p>

      <ul className="flex flex-wrap items-center gap-5">
        <li>
          <a
            href="https://github.com/markojanja"
            className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground"
          >
            <SiGithub aria-hidden="true" className="size-4" />
            GitHub
          </a>
        </li>
        <li>
          {/* TODO: real LinkedIn profile URL */}
          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground"
          >
            <FaLinkedin aria-hidden="true" className="size-4" />
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href="/Marko-Janjic-CV.pdf"
            download
            className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground"
          >
            <FileText aria-hidden="true" className="size-4" />
            CV (PDF)
          </a>
        </li>
      </ul>
    </footer>
  );
}
