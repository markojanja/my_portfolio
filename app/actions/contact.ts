"use server";
import { after } from "next/server";
import { z } from "zod";
import { notifyNewMessage } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { isRateLimited } from "@/lib/rate-limit";
import { messageSchema } from "@/lib/validation/contact";

export type ContactState =
  | {
      success?: boolean;
      errors?: Record<string, string[] | undefined>;
      formError?: string;
      values?: Record<string, string>;
    }
  | undefined;

const FIELDS = messageSchema.keyof().options;

function submittedValues(formData: FormData) {
  return Object.fromEntries(
    FIELDS.map((field) => {
      const value = formData.get(field);
      return [field, typeof value === "string" ? value : ""];
    }),
  );
}

export async function sendMessage(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  if (formData.get("website")) return { success: true };

  const values = submittedValues(formData);
  const res = messageSchema.safeParse(values);

  if (!res.success)
    return { errors: z.flattenError(res.error).fieldErrors, values };

  if (await isRateLimited("contact")) {
    return {
      formError:
        "You've sent several messages in a row. Try again in a few minutes, or message me on LinkedIn.",
      values,
    };
  }

  try {
    const { name, email, message } = res.data;
    await prisma.message.create({ data: { name, email, body: message } });
  } catch (error) {
    console.error("sendError: could not save the message", error);
    return {
      formError:
        "Your message didn't send. Try again in a few minutes, or message me on LinkedIn.",
      values,
    };
  }

  after(() => notifyNewMessage(res.data));

  return { success: true };
}
