import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().trim().min(2, "Enter your email address or username."),
  password: z.string().min(1, "Enter your password."),
});

export type SignInValues = z.infer<typeof signInSchema>;
