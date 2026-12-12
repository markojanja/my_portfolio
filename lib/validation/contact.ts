import { z } from "zod";

export const messageSchema = z.object({
  name: z.string().trim().min(1, "name fied is required.").max(50),
  email: z
    .string()
    .trim()
    .pipe(z.email("Please enter correct email address.").max(200)),
  message: z
    .string()
    .trim()
    .min(10, "Message is too short.")
    .max(5000, "Message is too long."),
});
