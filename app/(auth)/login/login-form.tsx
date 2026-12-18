"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signIn } from "./actions";

const inputClass =
  "h-auto bg-card px-3.5 py-3 md:text-base dark:bg-card focus-visible:border-primary focus-visible:ring-secondary aria-invalid:focus-visible:border-destructive";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(signIn, undefined);
  const hasError = Boolean(state?.error);

  return (
    <form action={formAction} noValidate className="grid gap-4">
      <Field className="gap-1.5">
        <FieldLabel htmlFor="email" className="text-[0.95rem]">
          Email
        </FieldLabel>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          aria-invalid={hasError}
          aria-describedby={hasError ? "login-error" : undefined}
          className={inputClass}
        />
      </Field>
      <Field className="gap-1.5">
        <FieldLabel htmlFor="password" className="text-[0.95rem]">
          Password
        </FieldLabel>
        <Input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          aria-invalid={hasError}
          aria-describedby={hasError ? "login-error" : undefined}
          className={inputClass}
        />
      </Field>

      <p
        id="login-error"
        role="alert"
        className="min-h-[1.6em] text-sm font-semibold text-destructive"
      >
        {state?.error}
      </p>

      <Button type="submit" size="pill" disabled={pending} className="w-full">
        {pending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
