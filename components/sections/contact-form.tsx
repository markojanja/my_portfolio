"use client";

import { sendMessage } from "@/app/actions/contact";
import { useActionState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, undefined);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state?.errors) return;
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [state]);

  const nameError = state?.errors?.name?.[0];
  const emailError = state?.errors?.email?.[0];
  const messageError = state?.errors?.message?.[0];

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="grid min-w-0 gap-4"
    >
      <Field className="gap-1.5">
        <FieldLabel htmlFor="name" className="text-[0.95rem]">
          Name
        </FieldLabel>
        <Input
          id="name"
          name="name"
          required
          autoComplete="name"
          defaultValue={state?.values?.name}
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? "name-error" : undefined}
          className="h-auto px-3.5 py-3 bg-card md:text-base dark:bg-card focus-visible:border-primary focus-visible:ring-secondary aria-invalid:focus-visible:border-destructive"
        />
        {nameError ? (
          <FieldError id="name-error">{nameError}</FieldError>
        ) : null}
      </Field>
      <Field className="gap-1.5">
        <FieldLabel htmlFor="email" className="text-[0.95rem]">
          Email
        </FieldLabel>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state?.values?.email}
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? "email-error" : undefined}
          className="h-auto px-3.5 py-3 bg-card md:text-base dark:bg-card focus-visible:border-primary focus-visible:ring-secondary aria-invalid:focus-visible:border-destructive"
        />
        {emailError ? (
          <FieldError id="email-error">{emailError}</FieldError>
        ) : null}
      </Field>
      <Field className="gap-1.5">
        <FieldLabel htmlFor="message" className="text-[0.95rem]">
          Message
        </FieldLabel>
        <Textarea
          id="message"
          name="message"
          required
          defaultValue={state?.values?.message}
          aria-invalid={Boolean(messageError)}
          aria-describedby={messageError ? "message-error" : undefined}
          className="min-h-35 resize-y h-auto px-3.5 py-3 bg-card md:text-base dark:bg-card focus-visible:border-primary focus-visible:ring-secondary aria-invalid:focus-visible:border-destructive"
        />
        {messageError ? (
          <FieldError id="message-error">{messageError}</FieldError>
        ) : null}
      </Field>

      <div aria-hidden="true" className="sr-only">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <Button type="submit" disabled={pending} size="pill">
          {pending ? "Sending..." : "Send message"}
        </Button>
      </div>

      <p
        aria-live="polite"
        className="min-h-[1.6em] font-semibold text-primary"
      >
        {state?.success
          ? "Thanks, your message was sent. I'll reply within two days."
          : state?.formError}
      </p>
    </form>
  );
}
