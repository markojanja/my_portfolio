import "server-only";
import type { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";

const messageSelect = {
  id: true,
  name: true,
  email: true,
  body: true,
  status: true,
  createdAt: true,
} satisfies Prisma.MessageSelect;

export type InboxMessage = Prisma.MessageGetPayload<{
  select: typeof messageSelect;
}>;

export async function getMessages() {
  await requireSession();

  return prisma.message.findMany({
    select: messageSelect,
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });
}

export async function getLatestMessages() {
  await requireSession();

  return prisma.message.findMany({
    where: {
      status: "NEW",
    },
    select: messageSelect,
    orderBy: { createdAt: "desc" },
    take: 3,
  });
}

export async function getMessagesCount() {
  await requireSession();

  return prisma.message.count({
    where: {
      status: "NEW",
    },
  });
}
