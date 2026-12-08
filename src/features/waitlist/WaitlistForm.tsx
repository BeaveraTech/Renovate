"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { SegmentedToggle } from "@/components/ui/SegmentedToggle";
import { Select } from "@/components/ui/Select";
import { specializationOptions } from "@/content/waitlist";
import { joinWaitlist } from "./actions";
import { waitlistSchema } from "./schema";

interface WaitlistFormValues {
  fullName: string;
  whatsapp: string;
  email: string;
  state: string;
  city: string;
  consent: boolean;
  company_website: string;
  specialization: string;
  specializationOther: string;
  homeDescription: string;
  renderedAt: number;
}

export interface WaitlistFormProps {
  initialTab?: "home" | "designer";
  isModal?: boolean;
  onTabChange?: (tab: "home" | "designer") => void;
  onSuccess?: () => void;
}

export function WaitlistForm({
  initialTab = "home",
  isModal = false,
  onTabChange,
  onSuccess,
}: WaitlistFormProps) {
  const [tab, setTab] = useState<"home" | "designer">(initialTab);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { isSubmitting },
  } = useForm<WaitlistFormValues>({
    defaultValues: {
      fullName: "",
      whatsapp: "",
      email: "",
      state: "",
      city: "",
      consent: false,
      company_website: "",
      specialization: "",
      specializationOther: "",
      homeDescription: "",
      renderedAt: 0,
    },
  });
  const [selectedSpecialization, setSelectedSpecialization] = useState("");

  useEffect(() => {
    setValue("renderedAt", Date.now());
  }, [setValue]);

  const changeTab = (value: string) => {
    const nextTab = value as "home" | "designer";
    setTab(nextTab);
    setValue("specialization", "");
    setValue("specializationOther", "");
    setValue("homeDescription", "");
    setSelectedSpecialization("");
    setFieldErrors({});
    setFormError("");
    onTabChange?.(nextTab);
  };

  const submit = async (values: WaitlistFormValues) => {
    setFormError("");
    setFieldErrors({});

    const input = {
      ...values,
      type: tab === "home" ? "family" : "designer",
    };
    if (values.renderedAt <= 0) {
      setFormError("Please wait a moment before submitting.");
      return;
    }
    const parsed = waitlistSchema.safeParse(input);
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

    try {
      const result = await joinWaitlist(input);
      if (!result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setFormError(result.error);
        return;
      }

      reset({
        fullName: "",
        whatsapp: "",
        email: "",
        state: "",
        city: "",
        consent: false,
        company_website: "",
        specialization: "",
        specializationOther: "",
        homeDescription: "",
        renderedAt: values.renderedAt,
      });
      setTab(initialTab);
      setSelectedSpecialization("");
      onTabChange?.(initialTab);
      onSuccess?.();
    } catch {
      setFormError("We couldn't submit your sign-up. Please try again later.");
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
        className={isModal ? "grid min-h-0 content-start gap-[20px] md:gap-[24px] overflow-y-auto scrollbar-hidden" : "contents"}
      >
        <div className="flex items-center gap-stack-sm rounded-large border border-color1 bg-bg2 p-[12px]">
          <AlertCircle className="shrink-0 text-color1" aria-hidden="true" />
          <p className="text-left text-small font-semibold">
            Joining costs nothing and does not guarantee selection. Application fees apply only when
            formal applications open on Jan 18.
          </p>
        </div>

        <SegmentedToggle
          label="Join as"
          value={tab}
          onChange={changeTab}
          options={[
            { label: "I have a home", value: "home" },
            { label: "I am a Creative Designer", value: "designer" },
          ]}
        />

        <div className="xs:grid-cols-1 grid gap-[20px] md:gap-[24px] md:grid-cols-2">
          <div className="xs:grid-cols-1 md:col-span-2">
            <Input
              {...register("fullName")}
              name="fullName"
              label="Full Name"
              placeholder="Type here"
              error={fieldErrors.fullName}
            />
          </div>
          <Input
            {...register("whatsapp")}
            name="whatsapp"
            label="WhatsApp Phone Number"
            placeholder="Type here"
            error={fieldErrors.whatsapp}
          />
          <Input
            {...register("email")}
            name="email"
            label="Email Address"
            type="email"
            placeholder="Type here"
            error={fieldErrors.email}
          />
          <Input
            {...register("state")}
            name="state"
            label="State"
            placeholder="Type here"
            error={fieldErrors.state}
          />
          <Input
            {...register("city")}
            name="city"
            label="City / Area"
            placeholder="Type here"
            error={fieldErrors.city}
          />
          {tab === "designer" ? (
            <div className="xs:col-span-1 sm:col-span-2">
              <Select
                {...register("specialization", {
                  onChange: (event) => {
                    setValue("specializationOther", "");
                    setSelectedSpecialization(event.target.value);
                    setFieldErrors((current) => ({ ...current, specializationOther: "" }));
                  },
                })}
                name="specialization"
                label="Area of Specialization"
                options={[{ label: "Select", value: "" }, ...specializationOptions]}
                error={fieldErrors.specialization}
              />
              {selectedSpecialization === "other" ? (
                <Input
                  {...register("specializationOther")}
                  name="specializationOther"
                  label="Area of Specialization"
                  placeholder="Type here"
                  maxLength={60}
                  error={fieldErrors.specializationOther}
                />
              ) : null}
            </div>
          ) : (
            <div className="xs:col-span-1 grid gap-stack-sm sm:col-span-2">
              <label htmlFor="homeDescription" className="text-left font-semibold text-color2">
                Home (optional) — Tell us briefly about your home and what you would most like to
                change
              </label>
              <textarea
                {...register("homeDescription")}
                id="homeDescription"
                name="homeDescription"
                placeholder="Write"
                maxLength={1000}
                rows={4}
                aria-invalid={Boolean(fieldErrors.homeDescription)}
                className="min-h-control w-full rounded-medium border border-textlight bg-bgwhite px-pad-xs py-stack-sm text-body text-color2 placeholder:text-textdark focus:border-color1 focus:ring-2 focus:ring-color1 focus:outline-none"
              />
              {fieldErrors.homeDescription ? (
                <p className="text-color1">{fieldErrors.homeDescription}</p>
              ) : null}
            </div>
          )}
        </div>

        <div className="rounded-medium border border-textlight bg-consent p-[12px]">
          <Checkbox
            {...register("consent")}
            name="consent"
            label={
              <>
                I agree to be contacted by Beavera Limited via Email or WhatsApp when applications
                open on Jan 18, and agree to the{" "}
                <a
                  className="text-color1 underline focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                  href="/privacy"
                >
                  Privacy Policy
                </a>
                .
              </>
            }
            error={fieldErrors.consent}
          />
        </div>
        {formError ? (
          <p role="alert" className="text-color1">
            {formError}
          </p>
        ) : null}
      </div>
      <div className={isModal ? "bg-bg1 pb-safe-bottom" : ""}>
        <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Join Waitlist Now"}
        </Button>
      </div>
    </form>
  );
}
