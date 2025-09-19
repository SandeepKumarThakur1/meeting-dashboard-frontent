import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  number: z.string().min(7, "Phone number must be at least 7 digits"), // ✅ keep string
});

export type UserFormValues = z.infer<typeof userSchema>;
