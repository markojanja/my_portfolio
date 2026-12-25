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

type DeleteCvProps = {
  action: () => Promise<void>;
};

export function DeleteCv({ action }: DeleteCvProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={<Button variant="outline" size="lg" />}
        className="w-fit text-destructive hover:text-destructive"
      >
        <Trash2 aria-hidden="true" />
        Delete CV
      </AlertDialogTrigger>
      <AlertDialogContent className="max-w-[calc(100%-2rem)]! sm:max-w-md!">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-lg font-bold">
            Delete your CV?
          </AlertDialogTitle>
          <AlertDialogDescription>
            The CV buttons disappear from your site, and links to /cv stop
            working until you upload a new one.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="lg">Keep CV</AlertDialogCancel>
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
      {pending ? "Deleting…" : "Delete CV"}
    </Button>
  );
}
