import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/watch/SocialLinks";
import { YouTubeCard } from "@/components/watch/YouTubeCard";
import { watchContent } from "@/content/watch";

export const metadata: Metadata = {
  title: "Watch",
  description:
    "Follow Renovate. on YouTube and social media for contestant introductions, transformation stories, and episode updates.",
};

export default function WatchPage() {
  return (
    <main className="flex-1 bg-bg1 py-[36px] md:py-[70px]">
      <Container className="grid gap-stack-lg">
        <div className="mx-auto grid max-w-4xl gap-stack-sm text-center">
          <h1 className="text-[24px] md:text-[51px]">{watchContent.title}</h1>
          <p className="text-[14px] md:text-[24px] text-text-medium">{watchContent.description}</p>
        </div>
        <YouTubeCard />
        <SocialLinks />
      </Container>
    </main>
  );
}
import type { Metadata } from "next";
