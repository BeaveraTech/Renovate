import { z } from "zod";

export const partnerPackSchema = z.object({
  companyName: z.string().trim().min(1, "Company or organization name is required."),
  contactName: z.string().trim().min(1, "Contact person name is required."),
  email: z.email("Enter a valid corporate email address."),
  phone: z.string().trim().min(1, "Phone or WhatsApp number is required."),
  partnershipInterest: z.string().trim().min(1, "Partnership interest is required."),
});

export type PartnerPackInput = z.infer<typeof partnerPackSchema>;
