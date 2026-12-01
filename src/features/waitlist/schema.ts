import { z } from "zod";
import { specializationOptions } from "@/content/waitlist";
import { slugifySpecialization } from "@/lib/slugify";

const commonFields = {
  fullName: z.string().trim().min(1, "Full name is required."),
  whatsapp: z.string().trim().min(1, "WhatsApp phone number is required."),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
  state: z.string().trim().min(1, "State is required."),
  city: z.string().trim().min(1, "City or area is required."),
  consent: z.literal(true, { error: "Consent is required." }),
  company_website: z.string().trim(),
  renderedAt: z.number().finite().int().positive(),
};

const designerOptions = specializationOptions.map((option) => option.value);

const waitlistInputSchema = z.discriminatedUnion("type", [
  z.object({
    ...commonFields,
    type: z.literal("designer"),
    specialization: z.enum(designerOptions),
    specializationOther: z.string().trim().max(60, "Use 60 characters or fewer.").optional(),
  }),
  z.object({
    ...commonFields,
    type: z.literal("family"),
    homeDescription: z.string().trim().max(1000, "Use 1000 characters or fewer.").optional(),
  }),
]);

export const waitlistSchema = waitlistInputSchema
  .superRefine((input, context) => {
    if (input.type !== "designer" || input.specialization !== "other") return;

    const slug = slugifySpecialization(input.specializationOther ?? "");
    if (!input.specializationOther?.trim() || slug === "other") {
      context.addIssue({
        code: "custom",
        path: ["specializationOther"],
        message: "Please enter your specific area.",
      });
    } else if (slug.length < 2 || slug.length > 60) {
      context.addIssue({
        code: "custom",
        path: ["specializationOther"],
        message: "Please use 2 to 60 letters or numbers.",
      });
    }
  })
  .transform((input) => {
    if (input.type === "designer") {
      const { specializationOther, ...designer } = input;
      return {
        ...designer,
        specialization:
          input.specialization === "other"
            ? slugifySpecialization(specializationOther ?? "")
            : input.specialization,
        homeDescription: null,
      };
    }

    return {
      ...input,
      specialization: null,
      homeDescription: input.homeDescription || null,
    };
  });

export type WaitlistInput = z.infer<typeof waitlistSchema>;
