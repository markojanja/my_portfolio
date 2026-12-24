"use client";

import { startTransition, useActionState } from "react";
import {
  changePassword,
  type SettingsFormState,
} from "@/app/(admin)/dashboard/settings/actions";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const controlClass =
  "h-auto px-3.5 py-3 bg-card md:text-base dark:bg-card focus-visible:border-primary focus-visible:ring-secondary aria-invalid:focus-visible:border-destructive";

export function PasswordForm() {
  const [state, formAction, pending] = useActionState<
    SettingsFormState,
    FormData
  >(changePassword, undefined);
  const errors = state?.errors;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className="grid max-w-xl gap-6"
    >
      <Field className="gap-1.5">
        <FieldLabel htmlFor="currentPassword" className="text-[0.95rem]">
          Current password
        </FieldLabel>
        <Input
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(errors?.currentPassword)}
          aria-describedby={
            errors?.currentPassword ? "currentPassword-error" : undefined
          }
          className={controlClass}
        />
        <FieldError id="currentPassword-error">
          {errors?.currentPassword?.[0]}
        </FieldError>
      </Field>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="newPassword" className="text-[0.95rem]">
          New password
        </FieldLabel>
        <Input
          id="newPassword"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={10}
          maxLength={128}
          aria-invalid={Boolean(errors?.newPassword)}
          aria-describedby={
            errors?.newPassword
              ? "newPassword-hint newPassword-error"
              : "newPassword-hint"
          }
          className={controlClass}
        />
        <FieldDescription id="newPassword-hint">
          At least 10 characters.
        </FieldDescription>
        <FieldError id="newPassword-error">
          {errors?.newPassword?.[0]}
        </FieldError>
      </Field>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="confirmPassword" className="text-[0.95rem]">
          Confirm new password
        </FieldLabel>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          aria-invalid={Boolean(errors?.confirmPassword)}
          aria-describedby={
            errors?.confirmPassword ? "confirmPassword-error" : undefined
          }
          className={controlClass}
        />
        <FieldError id="confirmPassword-error">
          {errors?.confirmPassword?.[0]}
        </FieldError>
      </Field>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="pill" disabled={pending}>
          {pending ? "Changing…" : "Change password"}
        </Button>
        <FieldError>{state?.formError}</FieldError>
      </div>
    </form>
  );
}
