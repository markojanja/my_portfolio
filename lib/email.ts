import "server-only";
import { Resend } from "resend";
import type { MessageInput } from "@/lib/validation/contact";

export async function notifyNewMessage(input: MessageInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL_TO;
  const from = process.env.CONTACT_EMAIL_FROM;

  if (!apiKey || !to || !from) {
    console.warn("notifyNewMessage: Resend env vars missing, email skipped.");
    return;
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: input.email,
    subject: `New message: ${input.name}`,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      "",
      input.message,
    ].join("\n"),
  });

  if (error) {
    console.error("notifyNewMessage: Resend error", error);
  }
}
