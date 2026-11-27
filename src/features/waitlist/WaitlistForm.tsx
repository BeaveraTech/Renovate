"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { SegmentedToggle } from "@/components/ui/SegmentedToggle";
import { Select } from "@/components/ui/Select";
import { waitlistSchema } from "./schema";
import { submitWaitlist } from "./actions";

export interface WaitlistFormProps {
  initialTab?: "designer" | "home";
  onTabChange?: (tab: "designer" | "home") => void;
  onSuccess?: () => void;
}

export function WaitlistForm({
  initialTab = "designer",
  onTabChange,
  onSuccess,
}: WaitlistFormProps) {
  const [tab, setTab] = useState<"designer" | "home">(initialTab);
  const [error, setError] = useState("");

  const changeTab = (value: string) => {
    const nextTab = value as "designer" | "home";
    setTab(nextTab);
    onTabChange?.(nextTab);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const input = {
      fullName: String(form.get("fullName") ?? ""),
      whatsapp: String(form.get("whatsapp") ?? ""),
      email: String(form.get("email") ?? ""),
      state: String(form.get("state") ?? ""),
      city: String(form.get("city") ?? ""),
      tab,
      consent: form.get("consent") === "on",
    };
    const parsed = waitlistSchema.safeParse(input);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }
    await submitWaitlist(parsed.data);
    onSuccess?.();
  };

  return (
    <form className="grid gap-pad-md" onSubmit={handleSubmit} noValidate>
      <div className="flex items-center gap-[8px] rounded-large border border-color1 bg-[#D6AE6233] px-[30px] py-[14px] sm:gap-[12px]">
        <AlertCircle className="shrink-0 text-color1" aria-hidden="true" />
        <p className="text-left text-[12px] font-semibold sm:text-subtitle">
          Joining costs nothing and does not guarantee selection. Application fees apply only when
          formal applications open on Jan 18.
        </p>
      </div>

      <SegmentedToggle
        label="Join as"
        value={tab}
        onChange={changeTab}
        options={[
          { label: "I am a Creative Designer", value: "designer" },
          { label: "I have a home", value: "home" },
        ]}
      />

      <div className="grid gap-pad-xs md:grid-cols-2">
        <div className="col-span-2">
          <Input name="fullName" label="Full Name" placeholder="Type here" />
        </div>
        <Input name="whatsapp" label="WhatsApp Phone Number" placeholder="Type here" />
        <Input name="email" label="Email Address" type="email" placeholder="Type here" />
        <Select
          name="state"
          label="State"
          options={[
            { label: "Select", value: "" },
            { label: "Lagos", value: "lagos" },
          ]}
        />
        <Input name="city" label="City / Area" placeholder="Type here" />
        {tab === "designer" ? (
          <>
            <div className="col-span-2">
              <Select
                name="designerType"
                label="Type of Designer"
                options={[
                  { label: "Select", value: "" },
                  { label: "Architect", value: "architect" },
                  { label: "Interior Designer", value: "interior-designer" },
                ]}
              />
            </div>
            <div className="col-span-2">
              <Input
                name="portfolio"
                label="Portfolio or Instagram Link (Optional)"
                placeholder="Type here"
              />
            </div>
          </>
        ) : (
          <>
            <div className="col-span-2">
              <Select
                name="homeIssue"
                label="Type of Home Issue"
                options={[
                  { label: "Select", value: "" },
                  { label: "Unsafe structure", value: "unsafe" },
                  { label: "Severe dilapidation", value: "dilapidation" },
                  { label: "Unfinished home", value: "unfinished" },
                ]}
              />
            </div>
            <div className="col-span-2">
              <Input name="homeDescription" label="Brief Description" placeholder="Type here" />
            </div>
          </>
        )}
      </div>

      <div className="rounded-large border border-textlight bg-[#f1f1f1] px-[30px] py-[14px]">
        <Checkbox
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
        />
      </div>
      {error ? (
        <p role="alert" className="text-color1">
          {error}
        </p>
      ) : null}
      <Button type="submit" variant="primary" className="w-full">
        Join Waitlist Now
      </Button>
    </form>
  );
}
