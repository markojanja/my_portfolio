import { Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import ContactForm from "./contact-form";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="page-container grid items-start gap-14 border-t border-border py-22 lg:grid-cols-2 lg:gap-16"
    >
      <div className="min-w-0">
        <Badge
          variant="outline"
          render={<p />}
          className="mb-5 h-auto gap-2 overflow-visible px-3.5 py-1.5 text-sm font-normal whitespace-normal"
        >
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-primary ring-4 ring-secondary"
          />
          Open to full-stack roles, remote or in Belgrade
        </Badge>
        <h2 id="contact-title" className="mb-3.5 text-title">
          Let&apos;s talk
        </h2>
        <p className="mb-6 max-w-[54ch] text-pretty text-muted-foreground">
          Use the form, email {/* TODO: real email address */}
          <a
            href="mailto:hello@example.com"
            className="rounded-sm font-semibold text-primary underline underline-offset-4 hover:decoration-2"
          >
            hello@example.com
          </a>
          , or message me on {/* TODO: real LinkedIn profile URL */}
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm font-semibold text-primary underline underline-offset-4 hover:decoration-2"
          >
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          . I reply within two days.
        </p>
        <a
          href="/Marko-Janjic-CV.pdf"
          download
          className={buttonVariants({ variant: "outline", size: "pill" })}
        >
          <Download aria-hidden="true" className="size-4.5" />
          Download my CV
        </a>
      </div>
      <ContactForm />
    </section>
  );
}
