import { z } from "zod";

export const changePasswordSchema = z
  .object({
    confirmPassword: z.string(),
    currentPassword: z.string().min(1, "Enter your current password."),
    newPassword: z
      .string()
      .min(10, "Use at least 10 characters.")
      .max(128, "Use 128 characters or fewer."),
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: "Choose a password you're not using now.",
    path: ["newPassword"],
  })
  .refine((data) => data.confirmPassword === data.newPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });
