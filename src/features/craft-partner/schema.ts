import { z } from "zod";
import { slugifySpecialization } from "@/lib/slugify";
import { craftPartnerContent } from "@/content/craft-partner";

const phoneSchema = z
  .string()
  .trim()
  .min(1, craftPartnerContent.validation.phoneRequired)
  .refine((value) => /^[+()\d\s-]+$/.test(value), craftPartnerContent.validation.invalidPhone)
  .refine((value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15;
  }, craftPartnerContent.validation.invalidPhone);

function deriveSpecializationTags(value: string): string[] {
  const pieces = value.split(/,|;|\/|\r?\n|&|\+|\band\b/gi);
  const tags = pieces
    .map((piece) => slugifySpecialization(piece.trim()))
    .filter((tag) => tag.length >= 2 && tag.length <= 40);

  return [...new Set(tags)];
}

export const craftPartnerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, craftPartnerContent.validation.shortName)
      .max(120, craftPartnerContent.validation.longName),
    contactPerson: z
      .string()
      .trim()
      .min(2, craftPartnerContent.validation.shortName)
      .max(120, craftPartnerContent.validation.longName),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(z.email(craftPartnerContent.validation.invalidEmail)),
    phone: phoneSchema,
    specialization: z
      .string()
      .trim()
      .transform((value) => value.replace(/\s+/g, " "))
      .pipe(
        z
          .string()
          .min(2, craftPartnerContent.validation.shortSpecialization)
          .max(200, craftPartnerContent.validation.longSpecialization),
      ),
    consent: z.literal(true, { error: craftPartnerContent.validation.consentRequired }),
    company_website: z.string().trim(),
    renderedAt: z.number().finite().int().positive(),
  })
  .superRefine((value, context) => {
    const tags = deriveSpecializationTags(value.specialization);
    if (tags.length === 0) {
      context.addIssue({
        code: "custom",
        path: ["specialization"],
        message: craftPartnerContent.noSkillsError,
      });
    } else if (tags.length > 10) {
      context.addIssue({
        code: "custom",
        path: ["specialization"],
        message: craftPartnerContent.tooManySkillsError,
      });
    }
  })
  .transform((value) => ({
    ...value,
    specialization_tags: deriveSpecializationTags(value.specialization),
  }));

export type CraftPartnerInput = z.infer<typeof craftPartnerSchema>;
