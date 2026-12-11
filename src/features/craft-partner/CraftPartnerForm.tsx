"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { siteConfig } from "@/config/site";
import { craftPartnerContent } from "@/content/craft-partner";
import { registerCraftPartner } from "./actions";
import { craftPartnerSchema } from "./schema";

interface CraftPartnerFormValues {
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  specialization: string;
  consent: boolean;
  company_website: string;
  renderedAt: number;
}

export interface CraftPartnerFormProps {
  onSuccess: () => void;
}

export function CraftPartnerForm({ onSuccess }: CraftPartnerFormProps) {
  const consentId = useId();
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { isSubmitting },
  } = useForm<CraftPartnerFormValues>({
    defaultValues: {
      name: "",
      contactPerson: "",
      email: "",
      phone: "",
      specialization: "",
      consent: false,
      company_website: "",
      renderedAt: 0,
    },
  });

  useEffect(() => {
    setValue("renderedAt", Date.now());
  }, [setValue]);

  const submit = async (values: CraftPartnerFormValues) => {
    setFormError("");
    setFieldErrors({});

    const parsed = craftPartnerSchema.safeParse(values);
    if (!parsed.success) {
      setFieldErrors(
        Object.fromEntries(
          parsed.error.issues
            .filter((issue) => issue.path.length > 0)
            .map((issue) => [String(issue.path[0]), issue.message]),
        ),
      );
      setFormError(craftPartnerContent.formError);
      return;
    }

    try {
      const result = await registerCraftPartner(values);
      if (!result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setFormError(result.error);
        return;
      }

      reset();
      onSuccess();
    } catch {
      setFormError(craftPartnerContent.submitError);
    }
  };

  return (
    <form
      className="grid h-full min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-stack-sm pb-[24px]"
      onSubmit={handleSubmit(submit)}
      noValidate
    >
      <input
        {...register("company_website")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <input type="hidden" {...register("renderedAt", { valueAsNumber: true })} />

      <div className="scrollbar-hidden grid min-h-0 content-start gap-stack-md overflow-y-auto px-pad-xs pb-stack-sm text-left">
        <div className="flex items-start gap-stack-sm rounded-large border border-color1 bg-bg2 p-pad-xs text-left">
          <AlertCircle className="mt-0.5 shrink-0 text-color1" aria-hidden="true" />
          <p className="text-body font-semibold">{craftPartnerContent.notice}</p>
        </div>

        <div className="grid gap-stack-md">
          <Input
            {...register("name")}
            name="name"
            label={craftPartnerContent.fields.name}
            labelClassName="text-body"
            placeholder={craftPartnerContent.fields.placeholder}
            error={fieldErrors.name}
            autoComplete="organization"
            required
          />
          <Input
            {...register("contactPerson")}
            name="contactPerson"
            label={craftPartnerContent.fields.contactPerson}
            labelClassName="text-body"
            placeholder={craftPartnerContent.fields.placeholder}
            error={fieldErrors.contactPerson}
            autoComplete="name"
            required
          />
          <Input
            {...register("email")}
            name="email"
            label={craftPartnerContent.fields.email}
            labelClassName="text-body"
            type="email"
            placeholder={craftPartnerContent.fields.placeholder}
            error={fieldErrors.email}
            autoComplete="email"
            required
          />
          <Input
            {...register("phone")}
            name="phone"
            label={craftPartnerContent.fields.phone}
            labelClassName="text-body"
            type="tel"
            placeholder={craftPartnerContent.fields.placeholder}
            error={fieldErrors.phone}
            autoComplete="tel"
            required
          />
          <Input
            {...register("specialization")}
            name="specialization"
            label={craftPartnerContent.fields.specialization}
            labelClassName="text-body"
            placeholder={craftPartnerContent.fields.placeholder}
            hint={craftPartnerContent.fields.specializationHint}
            error={fieldErrors.specialization}
            id="craft-specialization"
            aria-describedby={
              fieldErrors.specialization
                ? "craft-specialization-hint craft-specialization-error"
                : "craft-specialization-hint"
            }
            maxLength={200}
            required
          />
        </div>

        <div className="rounded-medium border border-textlight bg-consent p-pad-xs">
          <div className="grid gap-stack-sm">
            <div className="flex items-start gap-stack-sm">
              <input
                {...register("consent")}
                id={consentId}
                type="checkbox"
                required
                aria-invalid={Boolean(fieldErrors.consent)}
                aria-describedby={fieldErrors.consent ? `${consentId}-error` : undefined}
                className="mt-0.5 size-5 shrink-0 rounded-small border-textdark accent-color1 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
              />
              <label
                htmlFor={consentId}
                className="text-left text-body font-semibold text-textdark"
              >
                {craftPartnerContent.consent} {siteConfig.applicationsOpenDate}, and agree to the{" "}
                <Link
                  className="text-color1 underline focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                  href="/privacy"
                >
                  {craftPartnerContent.privacyLabel}
                </Link>
                .
              </label>
            </div>
            {fieldErrors.consent ? (
              <p id={`${consentId}-error`} className="text-body text-color1">
                {fieldErrors.consent}
              </p>
            ) : null}
          </div>
        </div>

        {formError ? (
          <p role="alert" className="text-body text-color1">
            {formError}
          </p>
        ) : null}
      </div>

      <div className="bg-bg1 px-pad-xs pt-stack-sm pb-safe-bottom">
        <Button type="submit" variant="secondary" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? craftPartnerContent.submitting : craftPartnerContent.submit}
        </Button>
      </div>
    </form>
  );
}
