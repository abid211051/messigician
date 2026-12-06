import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  messId: z.string().uuid(),
});

export const createMemberSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
});

export const createMealSchema = z.object({
  date: z.string(),
  mealCount: z.number().min(0),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type CreateMemberInput = z.infer<typeof createMemberSchema>;
export type CreateMealInput = z.infer<typeof createMealSchema>;
