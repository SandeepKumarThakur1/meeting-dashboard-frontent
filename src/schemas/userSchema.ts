import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  number: z
    .string()
    .min(1, "Phone number is required") // non-empty
    .regex(/^\d+$/, "Phone number must contain only digits"), // optional: digits only
});

export type UserFormValues = z.infer<typeof userSchema>;
