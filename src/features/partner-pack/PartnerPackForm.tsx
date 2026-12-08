"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { partnerContent } from "@/content/partner";
import { useModal } from "@/components/modals/ModalProvider";
import { requestPartnerPack } from "./actions";
import { partnerPackSchema } from "./schema";

interface PartnerPackFormValues {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  partnershipType: string;
  company_website: string;
  renderedAt: number;
}

export interface PartnerPackFormProps {
  onSuccess?: () => void;
  submitLabel?: string;
  dark?: boolean;
  labels?: typeof partnerContent.pack.fields;
  isModal?: boolean;
}

export function PartnerPackForm({
  onSuccess,
  submitLabel = "Submit",
  dark = false,
  labels = partnerContent.pack.fields,
  isModal = false,
}: PartnerPackFormProps) {
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { openSuccess } = useModal();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { isSubmitting },
  } = useForm<PartnerPackFormValues>({
    defaultValues: {
      companyName: "",
      contactPerson: "",
      email: "",
      phone: "",
      partnershipType: "",
      company_website: "",
      renderedAt: 0,
    },
  });

  useEffect(() => {
    setValue("renderedAt", Date.now());
  }, [setValue]);

  const submit = async (values: PartnerPackFormValues) => {
    setFormError("");
    setFieldErrors({});

    const input = values;
    if (input.renderedAt <= 0) {
      setFormError("Please wait a moment before submitting.");
      return;
    }
    const parsed = partnerPackSchema.safeParse(input);
    if (!parsed.success) {
      setFieldErrors(
        Object.fromEntries(
          parsed.error.issues
            .filter((issue) => issue.path.length > 0)
            .map((issue) => [String(issue.path[0]), issue.message]),
        ),
      );
      setFormError("Please check the highlighted fields.");
      return;
    }

    const returnFocusElement = document.activeElement;
    try {
      const result = await requestPartnerPack(input);
      if (!result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setFormError(result.error);
        return;
      }

      reset({
        companyName: "",
        contactPerson: "",
        email: "",
        phone: "",
        partnershipType: "",
        company_website: "",
        renderedAt: values.renderedAt,
      });
      if (onSuccess) {
        onSuccess();
        return;
      }

      openSuccess("partner", returnFocusElement instanceof HTMLElement ? returnFocusElement : null);
    } catch {
      setFormError("We couldn't submit your request. Please try again later.");
    }
  };

  return (
    <form
      className={
        isModal
          ? "grid h-full min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-stack-sm pb-[16px]"
          : "grid gap-stack-md"
      }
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
      <div
        className={isModal ? "grid min-h-0 content-start gap-stack-md overflow-y-auto" : "contents"}
      >
        <div className="xs:grid-cols-1 grid gap-gap md:grid-cols-2">
          <Input
            {...register("companyName")}
            labelClassName={dark ? "text-gold" : undefined}
            className={
              dark
                ? "xs:grid-cols-1 border-textlight bg-color3 text-bgwhite placeholder:text-textlight md:grid-cols-2"
                : undefined
            }
            label={labels.companyName}
            placeholder={labels.placeholder}
            error={fieldErrors.companyName}
          />
          <Input
            {...register("contactPerson")}
            labelClassName={dark ? "text-gold" : undefined}
            className={
              dark
                ? "border-textlight bg-color3 text-bgwhite placeholder:text-textlight"
                : undefined
            }
            label={labels.contactName}
            placeholder={labels.placeholder}
            error={fieldErrors.contactPerson}
          />
          <Input
            {...register("email")}
            labelClassName={dark ? "text-gold" : undefined}
            className={
              dark
                ? "border-textlight bg-color3 text-bgwhite placeholder:text-textlight"
                : undefined
            }
            label={labels.email}
            type="email"
            placeholder={labels.placeholder}
            error={fieldErrors.email}
          />
          <Input
            {...register("phone")}
            labelClassName={dark ? "text-gold" : undefined}
            className={
              dark
                ? "border-textlight bg-color3 text-bgwhite placeholder:text-textlight"
                : undefined
            }
            label={labels.phone}
            placeholder={labels.placeholder}
            error={fieldErrors.phone}
          />
          <div className="xs:col-span-1 sm:col-span-2">
            <Select
              {...register("partnershipType")}
              options={[{ label: labels.select, value: "" }, ...labels.options]}
              label={labels.interest}
              labelClassName={dark ? "text-gold" : undefined}
              className={dark ? "border-textlight bg-color3 text-bgwhite" : undefined}
              error={fieldErrors.partnershipType}
            />
          </div>
        </div>
        {formError ? (
          <p role="alert" className={dark ? "text-bgwhite" : "text-color1"}>
            {formError}
          </p>
        ) : null}
      </div>
      <div className={isModal ? "bg-bg1 pb-safe-bottom" : ""}>
        <Button
          type="submit"
          variant={dark ? "primary" : "secondary"}
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}
