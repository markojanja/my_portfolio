import { z } from "zod";
import { AvailabilityStatus } from "@/lib/generated/prisma/client";

export const availabilitySchema = z
  .object({
    status: z.enum(AvailabilityStatus, { error: "Choose a status." }),
    message: z.string().trim().max(150, "Use 150 characters or fewer."),
  })
  .refine((data) => data.status !== "OPEN_TO_WORK" || data.message !== "", {
    path: ["message"],
    error: "Enter a message to show on your site.",
  });
