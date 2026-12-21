"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import type { ProjectFormState } from "@/app/(admin)/dashboard/projects/actions";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ProjectItem } from "@/lib/admin/queries/projects";
import type { SkillOption } from "@/lib/admin/queries/skills";
import { ImageField } from "@/components/dashboard/image-field";
import { uploadImage } from "@/lib/upload-image";

type ProjectFormProps = {
  project?: ProjectItem;
  skills: SkillOption[];
  action: (
    state: ProjectFormState,
    formData: FormData,
  ) => Promise<ProjectFormState>;
};

const controlClass =
  "h-auto px-3.5 py-3 bg-card md:text-base dark:bg-card focus-visible:border-primary focus-visible:ring-secondary aria-invalid:focus-visible:border-destructive";

export function ProjectForm({ action, project, skills }: ProjectFormProps) {
  const uploadedRef = useRef<{ key: string; url: string } | null>(null);

  async function saveProject(prevState: ProjectFormState, formData: FormData) {
    const file = formData.get("image");
    formData.delete("image");

    if (file instanceof File && file.size > 0) {
      const key = `${file.name}-${file.size}-${file.lastModified}`;
      try {
        if (uploadedRef.current?.key !== key) {
          uploadedRef.current = { key, url: await uploadImage(file) };
        }
        formData.set("imageUrl", uploadedRef.current.url);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "The image didn't upload.";
        return { errors: { imageUrl: [message] } };
      }
    }

    return action(prevState, formData);
  }

  const [state, formAction, pending] = useActionState(saveProject, undefined);

  const formRef = useRef<HTMLFormElement>(null);
  const errors = state?.errors;

  useEffect(() => {
    if (!state?.errors) return;
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [state]);

  return (
    <form
      ref={formRef}
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => formAction(formData));
      }}
      className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_18rem]"
    >
      <div className="grid content-start gap-6">
        <Field className="gap-1.5">
          <FieldLabel htmlFor="name" className="text-[0.95rem]">
            Name
          </FieldLabel>
          <Input
            id="name"
            name="name"
            required
            defaultValue={project?.name}
            aria-invalid={Boolean(errors?.name)}
            aria-describedby={errors?.name ? "name-error" : undefined}
            className={controlClass}
          />
          <FieldError id="name-error">{errors?.name?.[0]}</FieldError>
        </Field>

        <Field className="gap-1.5">
          <FieldLabel htmlFor="excerpt" className="text-[0.95rem]">
            Short summary
          </FieldLabel>
          <Textarea
            id="excerpt"
            name="excerpt"
            required
            defaultValue={project?.excerpt}
            aria-invalid={Boolean(errors?.excerpt)}
            aria-describedby={errors?.excerpt ? "excerpt-error" : undefined}
            className={`${controlClass} min-h-20 resize-y`}
          />
          <FieldError id="excerpt-error">{errors?.excerpt?.[0]}</FieldError>
        </Field>

        <Field className="gap-1.5">
          <FieldLabel htmlFor="description" className="text-[0.95rem]">
            Description
          </FieldLabel>
          <Textarea
            id="description"
            name="description"
            required
            defaultValue={project?.description}
            aria-invalid={Boolean(errors?.description)}
            aria-describedby={
              errors?.description ? "description-error" : undefined
            }
            className={`${controlClass} min-h-48 resize-y`}
          />
          <FieldError id="description-error">
            {errors?.description?.[0]}
          </FieldError>
        </Field>

        <FieldSet className="gap-0">
          <FieldLegend className="mb-3 text-[0.95rem]!">Built with</FieldLegend>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <label
                key={skill.id}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-sm font-medium transition-colors hover:border-foreground has-checked:border-primary has-checked:bg-secondary has-checked:text-secondary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
              >
                <input
                  type="checkbox"
                  name="skillIds"
                  value={skill.id}
                  defaultChecked={project?.skills.some(
                    ({ id }) => id === skill.id,
                  )}
                  className="size-4 accent-primary outline-none"
                />
                {skill.name}
              </label>
            ))}
          </div>
        </FieldSet>
        <ImageField
          savedUrl={project?.imageUrl}
          error={errors?.imageUrl?.[0]}
        />
      </div>

      <div className="grid content-start gap-6 border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={project?.featured}
            className="mt-1 size-4 shrink-0 accent-primary"
          />
          <span>
            <span className="block text-[0.95rem] font-medium">
              Show on the home page
            </span>
            <span className="mt-0.5 block text-sm text-muted-foreground">
              Hidden projects only appear in the dashboard.
            </span>
          </span>
        </label>

        <Field className="gap-1.5">
          <FieldLabel htmlFor="startedAt" className="text-[0.95rem]">
            Start date
          </FieldLabel>
          <Input
            id="startedAt"
            name="startedAt"
            type="date"
            required
            defaultValue={project?.startedAt.toISOString().slice(0, 10)}
            aria-invalid={Boolean(errors?.startedAt)}
            aria-describedby={errors?.startedAt ? "startedAt-error" : undefined}
            className={controlClass}
          />
          <FieldError id="startedAt-error">{errors?.startedAt?.[0]}</FieldError>
        </Field>

        <Field className="gap-1.5">
          <FieldLabel htmlFor="endedAt" className="text-[0.95rem]">
            End date
          </FieldLabel>
          <Input
            id="endedAt"
            name="endedAt"
            type="date"
            defaultValue={project?.endedAt?.toISOString().slice(0, 10)}
            aria-invalid={Boolean(errors?.endedAt)}
            aria-describedby={
              errors?.endedAt ? "endedAt-hint endedAt-error" : "endedAt-hint"
            }
            className={controlClass}
          />
          <FieldDescription id="endedAt-hint">
            Leave empty if you still work on it.
          </FieldDescription>
          <FieldError id="endedAt-error">{errors?.endedAt?.[0]}</FieldError>
        </Field>

        <Field className="gap-1.5">
          <FieldLabel htmlFor="liveUrl" className="text-[0.95rem]">
            Live site (optional)
          </FieldLabel>
          <Input
            id="liveUrl"
            name="liveUrl"
            type="url"
            placeholder="https://"
            defaultValue={project?.liveUrl ?? undefined}
            aria-invalid={Boolean(errors?.liveUrl)}
            aria-describedby={errors?.liveUrl ? "liveUrl-error" : undefined}
            className={controlClass}
          />
          <FieldError id="liveUrl-error">{errors?.liveUrl?.[0]}</FieldError>
        </Field>

        <Field className="gap-1.5">
          <FieldLabel htmlFor="repoUrl" className="text-[0.95rem]">
            Repository (optional)
          </FieldLabel>
          <Input
            id="repoUrl"
            name="repoUrl"
            type="url"
            placeholder="https://"
            defaultValue={project?.repoUrl ?? undefined}
            aria-invalid={Boolean(errors?.repoUrl)}
            aria-describedby={errors?.repoUrl ? "repoUrl-error" : undefined}
            className={controlClass}
          />
          <FieldError id="repoUrl-error">{errors?.repoUrl?.[0]}</FieldError>
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6 lg:col-span-2">
        <Button type="submit" size="pill" disabled={pending}>
          {project ? "Save changes" : "Add project"}
        </Button>
        <Link
          href="/dashboard/projects"
          className={buttonVariants({ variant: "outline", size: "pill" })}
        >
          Cancel
        </Link>
        <FieldError>{state?.formError}</FieldError>
      </div>
    </form>
  );
}
