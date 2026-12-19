import { cacheLife, cacheTag } from "next/cache";
import type { Prisma } from "../generated/prisma/client";
import { prisma } from "@/lib/prisma";

const availabilitySelect = {
  status: true,
  message: true,
} satisfies Prisma.AvailabilitySelect;

export type Availability = Prisma.AvailabilityGetPayload<{
  select: typeof availabilitySelect;
}>;

export async function getAvailability() {
  "use cache";
  cacheLife("hours");
  cacheTag("availability");

  return prisma.availability.findUnique({
    where: { id: "main" },
    select: availabilitySelect,
  });
}
