import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { aboutContent } from "@/content/about";

export function ImpactIntro() {
  return (
    <section className="bg-bg1 py-pad-lg">
      <Container>
        <div className="grid overflow-hidden rounded-large sm:grid-cols-2">
          {aboutContent.impact.images.map((image) => (
            <div key={image.src} className="relative aspect-video bg-bgwhite">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="mx-auto mt-pad-md grid gap-pad-xs text-center">
          <h2 className="mx-auto max-w-2xl text-header">{aboutContent.impact.title}</h2>
          <p className="mx-auto max-w-5xl text-copy-25 text-[#737373]">
            {aboutContent.impact.description}
          </p>
        </div>
      </Container>
    </section>
  );
}
