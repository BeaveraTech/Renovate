import { AboutHero } from "@/components/about/AboutHero";
import { AboutOverview } from "@/components/about/AboutOverview";
import { CompanyInfo } from "@/components/about/CompanyInfo";
import { FounderQuote } from "@/components/about/FounderQuote";
import { ImpactIntro } from "@/components/about/ImpactIntro";
import { Team } from "@/components/about/Team";
import { VisionMission } from "@/components/about/VisionMission";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how Renovate. brings real families, creative designers, craft partners, judges, and brands together to transform homes.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <AboutHero />
      <AboutOverview />
      <VisionMission />
      <ImpactIntro />
      <FounderQuote />
      <Team />
      <CompanyInfo />
    </main>
  );
}
import type { Metadata } from "next";
