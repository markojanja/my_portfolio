"use client";
import { useState, startTransition } from "react";
import { Reply } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { InboxMessage } from "@/lib/admin/queries/messages";
import { updateMessageStatus } from "@/app/(admin)/dashboard/messages/actions";

const STATUS_LABELS: Record<InboxMessage["status"], string> = {
  NEW: "New",
  READ: "Read",
  ANSWERED: "Answered",
};

// A fixed locale and time zone, so the server and the browser print the same text.
const receivedAt = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Belgrade",
});

export function MessagesTable({ messages }: { messages: InboxMessage[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const selected = messages.find((message) => message.id === selectedId);

  function openMessage(message: InboxMessage) {
    setSelectedId(message.id);
    setOpen(true);

    if (message.status === "NEW") {
      const formData = new FormData();
      formData.set("id", message.id);
      formData.set("status", "READ");
      startTransition(() => updateMessageStatus(formData));
    }
  }

  return (
    <>
      <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card">
        <Table aria-label="Messages" className="table-fixed">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-12 w-32 pl-6 text-muted-foreground">
                Status
              </TableHead>
              <TableHead className="h-12 text-muted-foreground md:w-60">
                From
              </TableHead>
              <TableHead className="hidden h-12 text-muted-foreground md:table-cell">
                Message
              </TableHead>
              <TableHead className="hidden h-12 w-48 pr-6 text-right text-muted-foreground sm:table-cell">
                Received
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {messages.map((message) => (
              <TableRow
                key={message.id}
                data-status={message.status}
                className="group/row cursor-pointer text-muted-foreground data-[status=NEW]:text-foreground"
                onClick={() => openMessage(message)}
              >
                <TableCell className="py-4 pl-6">
                  <StatusLabel status={message.status} />
                </TableCell>
                <TableCell className="py-4 pr-6 md:pr-2">
                  <span className="block truncate text-base font-medium group-data-[status=NEW]/row:font-bold">
                    {message.name}
                  </span>
                  <span className="mt-0.5 block truncate text-muted-foreground">
                    {message.email}
                  </span>
                </TableCell>
                <TableCell className="hidden truncate py-4 md:table-cell">
                  {message.body}
                </TableCell>
                <TableCell className="hidden py-4 pr-6 text-right text-muted-foreground tabular-nums sm:table-cell">
                  <time dateTime={message.createdAt.toISOString()}>
                    {receivedAt.format(message.createdAt)}
                  </time>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-lg">
          {selected ? (
            <>
              <SheetHeader className="gap-1 border-b border-border py-6 pr-20 pl-6">
                <SheetTitle className="text-xl font-bold wrap-break-word">
                  {selected.name}
                </SheetTitle>
                <SheetDescription className="break-all">
                  {selected.email}
                </SheetDescription>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-muted-foreground tabular-nums">
                  <StatusLabel status={selected.status} />
                  <time dateTime={selected.createdAt.toISOString()}>
                    {receivedAt.format(selected.createdAt)}
                  </time>
                </div>
              </SheetHeader>

              <p className="flex-1 overflow-y-auto p-6 text-base leading-relaxed wrap-break-word whitespace-pre-wrap">
                {selected.body}
              </p>

              <SheetFooter className="flex-row flex-wrap gap-3 border-t border-border p-6">
                <a
                  href={`mailto:${selected.email}`}
                  className={buttonVariants({ size: "pill-sm" })}
                >
                  <Reply aria-hidden="true" />
                  Reply by email
                </a>
                {selected.status !== "ANSWERED" ? (
                  <form action={updateMessageStatus}>
                    <input type="hidden" name="id" value={selected.id} />
                    <Button
                      type="submit"
                      name="status"
                      value="ANSWERED"
                      variant="outline"
                      size="pill-sm"
                    >
                      Mark as answered
                    </Button>
                  </form>
                ) : null}
              </SheetFooter>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </>
  );
}

function StatusLabel({ status }: { status: InboxMessage["status"] }) {
  return (
    <span
      data-status={status}
      className="inline-block rounded-full bg-muted px-2.5 py-0.5 text-sm font-medium text-muted-foreground data-[status=ANSWERED]:bg-secondary data-[status=ANSWERED]:text-secondary-foreground data-[status=NEW]:bg-primary data-[status=NEW]:text-primary-foreground"
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
