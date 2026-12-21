"use client";

import { useFormStatus } from "react-dom";
import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type DeleteSkillProps = {
  name: string;
  projectCount: number;
  action: () => Promise<void>;
};

export function DeleteSkill({ name, projectCount, action }: DeleteSkillProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={<Button variant="ghost" size="icon" />}
        aria-label={`Delete ${name}`}
        className="size-9 text-muted-foreground hover:text-destructive"
      >
        <Trash2 aria-hidden="true" />
      </AlertDialogTrigger>
      <AlertDialogContent className="max-w-[calc(100%-2rem)]! sm:max-w-md!">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-lg font-bold wrap-anywhere">
            Delete {name}?
          </AlertDialogTitle>
          <AlertDialogDescription>
            {projectCount === 0
              ? "No projects use this skill."
              : projectCount === 1
                ? "1 project uses this skill. It will be removed from that project."
                : `${projectCount} projects use this skill. It will be removed from all of them.`}{" "}
            You can&apos;t undo this.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="lg">Keep skill</AlertDialogCancel>
          <form action={action} className="grid">
            <ConfirmButton />
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function ConfirmButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="destructive" size="lg" disabled={pending}>
      {pending ? "Deleting…" : "Delete skill"}
    </Button>
  );
}
