import { z } from "zod";
import { partnerContent } from "@/content/partner";

const partnershipTypes = partnerContent.pack.fields.options.map((option) => option.value);

export const partnerPackSchema = z.object({
  companyName: z.string().trim().min(1, "Company or organization name is required."),
  contactPerson: z.string().trim().min(1, "Contact person name is required."),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid corporate email address.")),
  phone: z.string().trim().min(1, "Phone or WhatsApp number is required."),
  partnershipType: z
    .string()
    .trim()
    .refine(
      (value) => partnershipTypes.some((partnershipType) => partnershipType === value),
      "Please choose a partnership interest.",
    ),
  company_website: z.string().trim(),
  renderedAt: z.number().finite().int().positive(),
});

export type PartnerPackInput = z.infer<typeof partnerPackSchema>;
