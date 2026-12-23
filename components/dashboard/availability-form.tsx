"use client";
import { useActionState, startTransition } from "react";
import {
  updateAvailability,
  type SettingsFormState,
} from "@/app/(admin)/dashboard/settings/actions";
import type { AvailabilityItem } from "@/lib/admin/queries/settings";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const STATUS_OPTIONS = [
  {
    value: "OPEN_TO_WORK",
    label: "Open to work",
    hint: "Shows the badge with your message.",
  },
  {
    value: "NOT_AVAILABLE",
    label: "Not available",
    hint: "Hides the badge.",
  },
] satisfies {
  value: AvailabilityItem["status"];
  label: string;
  hint: string;
}[];

type AvailabilityFormProps = {
  availability: AvailabilityItem | null;
};

export function AvailabilityForm({ availability }: AvailabilityFormProps) {
  const [state, formAction, pending] = useActionState<
    SettingsFormState,
    FormData
  >(updateAvailability, undefined);
  const errors = state?.errors;
  const status = availability?.status ?? "NOT_AVAILABLE";
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className="grid max-w-xl gap-6"
    >
      <FieldSet
        className="gap-0"
        aria-describedby={errors?.status ? "status-error" : undefined}
      >
        <FieldLegend className="mb-3 text-[0.95rem]!">Status</FieldLegend>
        <div className="grid gap-3 sm:grid-cols-2">
          {STATUS_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-foreground has-checked:border-primary has-checked:bg-secondary has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
            >
              <input
                type="radio"
                name="status"
                value={option.value}
                defaultChecked={option.value === status}
                className="mt-1 size-4 shrink-0 accent-primary outline-none"
              />
              <span>
                <span className="block font-semibold">{option.label}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  {option.hint}
                </span>
              </span>
            </label>
          ))}
        </div>
        <FieldError id="status-error" className="mt-2">
          {errors?.status?.[0]}
        </FieldError>
      </FieldSet>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="message" className="text-[0.95rem]">
          Message
        </FieldLabel>
        <Textarea
          id="message"
          name="message"
          maxLength={150}
          defaultValue={availability?.message ?? ""}
          placeholder="Open to full-stack roles, remote or in Belgrade"
          aria-invalid={Boolean(errors?.message)}
          aria-describedby={
            errors?.message ? "message-hint message-error" : "message-hint"
          }
          className="min-h-20 resize-y px-3.5 py-3 bg-card md:text-base dark:bg-card focus-visible:border-primary focus-visible:ring-secondary aria-invalid:focus-visible:border-destructive"
        />
        <FieldDescription id="message-hint">
          Keep it to one line. Only shown while you&apos;re open to work.
        </FieldDescription>
        <FieldError id="message-error">{errors?.message?.[0]}</FieldError>
      </Field>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="pill" disabled={pending}>
          {pending ? "Saving…" : "Save availability"}
        </Button>
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {state?.success && !pending ? "Saved" : ""}
        </p>
        <FieldError>{state?.formError}</FieldError>
      </div>
    </form>
  );
}
