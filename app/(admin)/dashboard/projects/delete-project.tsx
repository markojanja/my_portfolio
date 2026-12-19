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

type DeleteProjectProps = {
  name: string;
  action: () => Promise<void>;
};

export function DeleteProject({ name, action }: DeleteProjectProps) {
  return (
    <section
      aria-labelledby="delete-title"
      className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-3xl border border-border px-6 py-5"
    >
      <div>
        <h2 id="delete-title" className="font-bold">
          Delete this project
        </h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          To only take it off the home page, untick &quot;Show on the home
          page&quot; instead.
        </p>
      </div>

      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="destructive" size="lg" />}>
          <Trash2 aria-hidden="true" />
          Delete project
        </AlertDialogTrigger>
        <AlertDialogContent className="max-w-[calc(100%-2rem)]! sm:max-w-md!">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-bold wrap-anywhere">
              Delete {name}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              It will be removed from the dashboard and the home page. You
              can&apos;t undo this.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel size="lg">Keep project</AlertDialogCancel>
            <form action={action} className="grid">
              <ConfirmButton />
            </form>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

function ConfirmButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="destructive" size="lg" disabled={pending}>
      {pending ? "Deleting…" : "Delete project"}
    </Button>
  );
}
