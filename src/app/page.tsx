import { ApplicationsCta } from "@/components/home/ApplicationsCta";
import { Hero } from "@/components/home/Hero";
import { Judges } from "@/components/home/Judges";
import { ProblemCards } from "@/components/home/ProblemCards";
import { PartnerCta } from "@/components/home/PartnerCta";
import { ShowSteps } from "@/components/home/ShowSteps";
import { Solution } from "@/components/home/Solution";
import { WatchTeaser } from "@/components/home/WatchTeaser";
import { WhoIsOnTheShow } from "@/components/home/WhoIsOnTheShow";

export const metadata: Metadata = {
  title: "Home | Renovate.",
  description:
    "Real homes, real stories, and extraordinary transformations. Watch, vote, and help a family get a brand new beginning.",
};

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <ProblemCards />
      <Solution />
      <ShowSteps />
      <Judges />
      <WhoIsOnTheShow />
      <WatchTeaser />
      <ApplicationsCta />
      <PartnerCta />
    </main>
  );
}
import type { Metadata } from "next";
