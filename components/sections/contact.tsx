import { Badge } from "@/components/ui/badge";
import ContactForm from "./contact-form";
import { getAvailability } from "@/lib/queries/availability";

export async function Contact() {
  const availability = await getAvailability();
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="page-container grid items-start gap-14 border-t border-border py-22 lg:grid-cols-2 lg:gap-16"
    >
      <div className="min-w-0">
        {availability?.status === "OPEN_TO_WORK" ? (
          <Badge
            variant="outline"
            render={<p />}
            className="mb-5 h-auto gap-2 overflow-visible px-3.5 py-1.5 text-sm font-normal whitespace-normal"
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-primary ring-4 ring-secondary"
            />
            {availability.message}
          </Badge>
        ) : null}

        <h2 id="contact-title" className="mb-3.5 text-title">
          Let&apos;s talk
        </h2>
        <p className="max-w-[54ch] text-pretty text-muted-foreground">
          Use the form or message me on{" "}
          <a
            href="https://www.linkedin.com/in/marko-janjic-a8809585/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm font-semibold text-primary underline underline-offset-4 hover:decoration-2"
          >
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          . I reply within two days.
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
