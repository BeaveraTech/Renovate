"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { partnerPackSchema } from "./schema";
import { submitPartnerPack } from "./actions";
import { partnerContent } from "@/content/partner";
import { useModal } from "@/components/modals/ModalProvider";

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
  const [error, setError] = useState("");
  const { openSuccess } = useModal();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const formElement = event.currentTarget;
    const returnFocusElement =
      formElement.querySelector<HTMLButtonElement>('button[type="submit"]');
    const form = new FormData(formElement);
    const input = {
      companyName: String(form.get("companyName") ?? ""),
      contactName: String(form.get("contactName") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      partnershipInterest: String(form.get("partnershipInterest") ?? ""),
    };
    const parsed = partnerPackSchema.safeParse(input);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }
    const result = await submitPartnerPack(parsed.data);
    if (!result.ok) {
      setError(result.message);
      return;
    }

    formElement.reset();
    if (onSuccess) {
      onSuccess();
      return;
    }

    openSuccess("partner", returnFocusElement);
  };

  return (
    <form className="grid gap-pad-md" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-pad-xs sm:grid-cols-2">
        <div className={`${isModal ? "col-span-2" : "col-span-2 sm:col-span-1"}`}>
          <Input
            labelClassName={dark ? "text-[#D6AE62]" : undefined}
            className={
              dark
                ? "border-textlight bg-color3 text-bgwhite placeholder:text-textlight"
                : undefined
            }
            name="companyName"
            label={labels.companyName}
            placeholder={labels.placeholder}
          />
        </div>
        <div className={`${isModal ? "col-span-2" : "col-span-2 sm:col-span-1"}`}>
          <Input
            labelClassName={dark ? "text-[#D6AE62]" : undefined}
            className={
              dark
                ? "border-textlight bg-color3 text-bgwhite placeholder:text-textlight"
                : undefined
            }
            name="contactName"
            label={labels.contactName}
            placeholder={labels.placeholder}
          />
        </div>
        <div className={`${isModal ? "col-span-2" : "col-span-2 sm:col-span-1"}`}>
          <Input
            labelClassName={dark ? "text-[#D6AE62]" : undefined}
            className={
              dark
                ? "border-textlight bg-color3 text-bgwhite placeholder:text-textlight"
                : undefined
            }
            name="email"
            label={labels.email}
            type="email"
            placeholder={labels.placeholder}
          />
        </div>
        <div className={`${isModal ? "col-span-2" : "col-span-2 sm:col-span-1"}`}>
          <Input
            labelClassName={dark ? "text-[#D6AE62]" : undefined}
            className={
              dark
                ? "border-textlight bg-color3 text-bgwhite placeholder:text-textlight"
                : undefined
            }
            name="phone"
            label={labels.phone}
            placeholder={labels.placeholder}
          />
        </div>
        <div className={`col-span-2`}>
          <Select
            name="partnershipInterest"
            options={[{ label: labels.select, value: "" }, ...labels.options]}
            label={labels.interest}
            labelClassName={dark ? "text-[#D6AE62]" : undefined}
            className={dark ? "border-textlight bg-color3 text-bgwhite" : undefined}
          />
        </div>
      </div>
      {error ? (
        <p role="alert" className={dark ? "text-bgwhite" : "text-color1"}>
          {error}
        </p>
      ) : null}
      <Button type="submit" variant={dark ? "primary" : "secondary"} className="w-full">
        {submitLabel}
      </Button>
    </form>
  );
}
