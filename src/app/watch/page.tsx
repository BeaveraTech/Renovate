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
    <main className="flex-1 bg-bg1 py-pad-lg">
      <Container className="grid gap-pad-lg">
        <div className="mx-auto grid max-w-5xl gap-pad-xs text-center">
          <h1 className="text-watch-heading">{watchContent.title}</h1>
          <p className="text-watch-description text-[#737373]">{watchContent.description}</p>
        </div>
        <YouTubeCard />
        <SocialLinks />
      </Container>
    </main>
  );
}
import type { Metadata } from "next";
