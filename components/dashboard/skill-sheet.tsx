"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from "react";
import { Pencil, Plus } from "lucide-react";
import type { SkillFormState } from "@/app/(admin)/dashboard/skills/actions";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { SkillItem } from "@/lib/admin/queries/skills";
import { CATEGORY_LABELS } from "@/lib/skill-categories";

type SkillAction = (
  state: SkillFormState,
  formData: FormData,
) => Promise<SkillFormState>;

type SkillSheetProps = {
  action: SkillAction;
  skill?: SkillItem;
};

const controlClass =
  "h-auto px-3.5 py-3 bg-card md:text-base dark:bg-card focus-visible:border-primary focus-visible:ring-secondary aria-invalid:focus-visible:border-destructive";

export function SkillSheet({ action, skill }: SkillSheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {skill ? (
        <SheetTrigger
          render={<Button variant="outline" size="lg" />}
          aria-label={`Edit ${skill.name}`}
        >
          <Pencil aria-hidden="true" />
          Edit
        </SheetTrigger>
      ) : (
        <SheetTrigger render={<Button size="pill" />}>
          <Plus aria-hidden="true" />
          Add a skill
        </SheetTrigger>
      )}

      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-lg">
        <SheetHeader className="gap-1 border-b border-border py-6 pr-20 pl-6">
          <SheetTitle className="text-xl font-bold wrap-break-word">
            {skill ? `Edit ${skill.name}` : "Add a skill"}
          </SheetTitle>
          <SheetDescription>
            {skill
              ? "Changes also show on the projects that use it."
              : "It goes last in its category."}
          </SheetDescription>
        </SheetHeader>
        <SkillForm
          action={action}
          skill={skill}
          onSaved={() => setOpen(false)}
        />
      </SheetContent>
    </Sheet>
  );
}

function SkillForm({
  action,
  skill,
  onSaved,
}: SkillSheetProps & { onSaved: () => void }) {
  async function saveSkill(prevState: SkillFormState, formData: FormData) {
    const result = await action(prevState, formData);
    if (result?.success) onSaved();
    return result;
  }

  const [state, formAction, pending] = useActionState(saveSkill, undefined);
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
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="grid flex-1 content-start gap-6 overflow-y-auto p-6">
        <Field className="gap-1.5">
          <FieldLabel htmlFor="name" className="text-[0.95rem]">
            Name
          </FieldLabel>
          <Input
            id="name"
            name="name"
            required
            defaultValue={skill?.name}
            aria-invalid={Boolean(errors?.name)}
            aria-describedby={errors?.name ? "name-error" : undefined}
            className={controlClass}
          />
          <FieldError id="name-error">{errors?.name?.[0]}</FieldError>
        </Field>

        <Field className="gap-1.5">
          <FieldLabel htmlFor="category" className="text-[0.95rem]">
            Category
          </FieldLabel>
          <select
            id="category"
            name="category"
            required
            defaultValue={skill?.category ?? ""}
            aria-invalid={Boolean(errors?.category)}
            aria-describedby={errors?.category ? "category-error" : undefined}
            className="rounded-lg border border-input bg-card px-3.5 py-3 text-base transition-colors outline-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-secondary aria-invalid:border-destructive"
          >
            <option value="" disabled>
              Choose a category
            </option>
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <FieldError id="category-error">{errors?.category?.[0]}</FieldError>
        </Field>

        <Field className="gap-1.5">
          <FieldLabel htmlFor="icon" className="text-[0.95rem]">
            Icon
          </FieldLabel>
          <Input
            id="icon"
            name="icon"
            required
            placeholder="SiReact"
            autoComplete="off"
            spellCheck={false}
            defaultValue={skill?.icon}
            aria-invalid={Boolean(errors?.icon)}
            aria-describedby={
              errors?.icon ? "icon-hint icon-error" : "icon-hint"
            }
            className={controlClass}
          />
          <FieldDescription id="icon-hint">
            Copy the name from{" "}
            <a
              href="https://react-icons.github.io/react-icons/icons/si/"
              target="_blank"
              rel="noopener noreferrer"
            >
              the Simple Icons list
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </FieldDescription>
          <FieldError id="icon-error">{errors?.icon?.[0]}</FieldError>
        </Field>
      </div>

      <SheetFooter className="flex-row flex-wrap items-center gap-3 border-t border-border p-6">
        <Button type="submit" size="pill" disabled={pending}>
          {skill ? "Save changes" : "Add skill"}
        </Button>
        <FieldError>{state?.formError}</FieldError>
      </SheetFooter>
    </form>
  );
}
