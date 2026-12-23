import { Prisma } from "../../generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireSession } from "../../sessions";

const availabilitySelect = {
  status: true,
  message: true,
} satisfies Prisma.AvailabilitySelect;

export type AvailabilityItem = Prisma.AvailabilityGetPayload<{
  select: typeof availabilitySelect;
}>;

export async function getAvailabilityForEdit() {
  await requireSession();

  return prisma.availability.findUnique({
    where: { id: "main" },
    select: availabilitySelect,
  });
}
