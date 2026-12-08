import { CorePillars } from "@/components/partner/CorePillars";
import { CraftPartnerCard } from "@/components/partner/CraftPartnerCard";
import { PartnerHero } from "@/components/partner/PartnerHero";
import { PartnerPackSection } from "@/components/partner/PartnerPackSection";
import { PlatformForEveryone } from "@/components/partner/PlatformForEveryone";
import { SponsorshipOpportunities } from "@/components/partner/SponsorshipOpportunities";
import { WhyPartner } from "@/components/partner/WhyPartner";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Partner with Renovate. to connect your brand with audiences through home transformations, creativity, entertainment, and social impact.",
};

export default function PartnerPage() {
  return (
    <main className="flex-1">
      <PartnerHero />
      <WhyPartner />
      <SponsorshipOpportunities />
      <CraftPartnerCard />
      <PlatformForEveryone />
      <CorePillars />
      <PartnerPackSection />
    </main>
  );
}
import type { Metadata } from "next";
