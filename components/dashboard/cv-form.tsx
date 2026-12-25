"use client";

import { startTransition, useActionState, useRef } from "react";
import { FileText } from "lucide-react";
import {
  updateCv,
  type SettingsFormState,
} from "@/app/(admin)/dashboard/settings/actions";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import type { CvItem } from "@/lib/admin/queries/settings";
import { formatMonthYear } from "@/lib/format-date";
import { uploadCv } from "@/lib/upload-cv";

type CvFormProps = {
  cv: CvItem | null;
};

export function CvForm({ cv }: CvFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const uploadedRef = useRef<{ key: string; url: string } | null>(null);

  async function saveCv(prevState: SettingsFormState, formData: FormData) {
    const file = formData.get("file");
    formData.delete("file");

    if (!(file instanceof File) || file.size === 0) {
      return { errors: { url: ["Choose a PDF file."] } };
    }

    const key = `${file.name}-${file.size}-${file.lastModified}`;
    try {
      if (uploadedRef.current?.key !== key) {
        uploadedRef.current = { key, url: await uploadCv(file) };
      }
      formData.set("url", uploadedRef.current.url);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "The CV didn't upload.";
      return { errors: { url: [message] } };
    }

    const result = await updateCv(prevState, formData);
    if (result?.success) {
      uploadedRef.current = null;
      formRef.current?.reset();
    }
    return result;
  }

  const [state, formAction, pending] = useActionState<
    SettingsFormState,
    FormData
  >(saveCv, undefined);
  const errors = state?.errors;

  return (
    <form
      ref={formRef}
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className="grid max-w-xl gap-6"
    >
      <div className="flex items-center gap-4 rounded-2xl border border-dashed border-border p-4">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary"
        >
          <FileText className="size-5" />
        </span>
        {cv ? (
          <div>
            <a
              href={cv.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              View current CV
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="text-sm text-muted-foreground">
              Updated {formatMonthYear(cv.updatedAt)}
            </p>
          </div>
        ) : (
          <p className="text-muted-foreground">No CV uploaded yet.</p>
        )}
      </div>

      <Field className="gap-1.5">
        <FieldLabel htmlFor="cv-file" className="text-[0.95rem]">
          PDF file
        </FieldLabel>
        <input
          id="cv-file"
          name="file"
          type="file"
          accept="application/pdf"
          required
          aria-invalid={Boolean(errors?.url)}
          aria-describedby={
            errors?.url ? "cv-file-hint cv-file-error" : "cv-file-hint"
          }
          className="cursor-pointer rounded-lg border border-input bg-card p-2 text-sm text-muted-foreground transition-colors outline-none file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:font-medium file:text-secondary-foreground hover:border-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-secondary aria-invalid:border-destructive"
        />
        <FieldDescription id="cv-file-hint">
          Up to 10 MB. A new file replaces the old one.
        </FieldDescription>
        <FieldError id="cv-file-error">{errors?.url?.[0]}</FieldError>
      </Field>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="pill" disabled={pending}>
          {pending ? "Uploading…" : cv ? "Replace CV" : "Upload CV"}
        </Button>
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {state?.success && !pending && cv ? "Saved" : ""}
        </p>
        <FieldError>{state?.formError}</FieldError>
      </div>
    </form>
  );
}
