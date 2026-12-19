"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";

const updateStatusSchema = z.object({
  id: z.cuid(),
  status: z.enum(["READ", "ANSWERED"]),
});

export async function updateMessageStatus(formData: FormData) {
  await requireSession();

  const { id, status } = updateStatusSchema.parse({
    id: formData.get("id"),
    status: formData.get("status"),
  });

  await prisma.message.update({ where: { id }, data: { status } });

  refresh();
}
