import { Suspense } from "react";
import { Inbox } from "lucide-react";
import { getMessages } from "@/lib/admin/queries/messages";
import { MessagesTable } from "@/components/dashboard/messages-table";

export default function MessagesPage() {
  return (
    <>
      <header className="border-b border-border pb-8">
        <h1 className="text-title">Messages</h1>
        <p className="mt-2 text-muted-foreground">
          Everything sent through the contact form, new messages first.
        </p>
      </header>

      <Suspense
        fallback={
          <p role="status" className="py-24 text-center text-muted-foreground">
            Loading messages…
          </p>
        }
      >
        <MessageList />
      </Suspense>
    </>
  );
}

async function MessageList() {
  const messages = await getMessages();

  if (messages.length === 0) {
    return (
      <div className="mt-8 grid place-items-center gap-2 rounded-3xl border border-dashed border-border px-6 py-20 text-center">
        <span
          aria-hidden="true"
          className="mb-2 grid size-12 place-items-center rounded-2xl bg-secondary text-primary"
        >
          <Inbox className="size-6" />
        </span>
        <p className="font-semibold">No messages yet</p>
        <p className="max-w-[36ch] text-sm text-pretty text-muted-foreground">
          When someone sends the contact form, the message shows up here.
        </p>
      </div>
    );
  }

  return <MessagesTable messages={messages} />;
}
