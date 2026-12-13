import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email"),
  subject: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(5000),
  /** Honeypot — must stay empty. Bots fill every field. */
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
