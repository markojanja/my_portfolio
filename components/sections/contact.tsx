import { Download } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="page-container grid items-start gap-14 border-t border-border py-22 lg:grid-cols-2 lg:gap-16"
    >
      <div className="min-w-0">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-sm">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-primary ring-4 ring-secondary"
          />
          Open to full-stack roles, remote or in Belgrade
        </p>
        <h2 id="contact-title" className="mb-3.5 text-title">
          Let&apos;s talk
        </h2>
        <p className="mb-6 max-w-[54ch] text-pretty text-muted-foreground">
          Use the form, email{" "}
          {/* TODO: real email address */}
          <a
            href="mailto:hello@example.com"
            className="rounded-sm font-semibold text-primary underline underline-offset-4 hover:decoration-2"
          >
            hello@example.com
          </a>
          , or message me on{" "}
          {/* TODO: real LinkedIn profile URL */}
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
          className="inline-flex items-center gap-2 rounded-full border border-border px-5.5 py-3.25 font-semibold text-foreground transition-colors hover:border-foreground"
        >
          <Download aria-hidden="true" className="size-4.5" />
          Download my CV
        </a>
      </div>

      {/* Markup only. Phase 3: move this form into a client component
          and wire it to a Server Action with useActionState. */}
      <form className="grid min-w-0 gap-4">
        <label className="grid gap-1.5 text-[0.95rem] font-medium">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            className="rounded-lg border border-input bg-card px-3.5 py-3 text-base font-normal text-foreground transition-[border-color,box-shadow] outline-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-secondary"
          />
        </label>
        <label className="grid gap-1.5 text-[0.95rem] font-medium">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="rounded-lg border border-input bg-card px-3.5 py-3 text-base font-normal text-foreground transition-[border-color,box-shadow] outline-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-secondary"
          />
        </label>
        <label className="grid gap-1.5 text-[0.95rem] font-medium">
          Message
          <textarea
            name="message"
            required
            className="min-h-35 resize-y rounded-lg border border-input bg-card px-3.5 py-3 text-base font-normal text-foreground transition-[border-color,box-shadow] outline-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-secondary"
          />
        </label>
        <div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5.5 py-3.25 font-semibold text-primary-foreground transition-[filter] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Send message
          </button>
        </div>
        {/* Success / error message goes here (Phase 3) */}
        <p aria-live="polite" className="min-h-[1.6em] font-semibold text-primary" />
      </form>
    </section>
  );
}
