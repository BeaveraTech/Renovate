import { z } from "zod";

export const waitlistSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required."),
  whatsapp: z.string().trim().min(1, "WhatsApp phone number is required."),
  email: z.email("Enter a valid email address."),
  state: z.string().trim().min(1, "State is required."),
  city: z.string().trim().min(1, "City or area is required."),
  tab: z.enum(["designer", "home"]),
  consent: z.literal(true, { error: "Consent is required." }),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
