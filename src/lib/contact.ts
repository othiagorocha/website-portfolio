import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email(),
  company: z.string().trim().max(120),
  message: z.string().trim().min(10).max(2000),
});

export type ContactValues = z.infer<typeof contactSchema>;

export function createContactSchema(messages: {
  name: string;
  email: string;
  company: string;
  message: string;
  messageLong: string;
}) {
  return z.object({
    name: z.string().trim().min(2, messages.name).max(80, messages.name),
    email: z.email(messages.email),
    company: z.string().trim().max(120, messages.company),
    message: z
      .string()
      .trim()
      .min(10, messages.message)
      .max(2000, messages.messageLong),
  });
}
