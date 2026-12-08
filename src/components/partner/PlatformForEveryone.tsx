import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { partnerContent } from "@/content/partner";
import Image from "next/image";

export function PlatformForEveryone() {
  return (
    <section className="bg-bgwhite py-section">
      <Container>
        <SectionHeading
          title={partnerContent.platform.title}
          description={partnerContent.platform.description}
          className="mb-stack-md w-full max-w-content"
        />
        <div className="flex flex-wrap justify-center gap-gap">
          {partnerContent.platform.images.map((image, index) => (
            <div
              key={`${image.alt}-${index}`}
              className="relative aspect-[3/2] w-full min-w-0 shrink-0 basis-full overflow-hidden rounded-large bg-bg1 sm:basis-[calc((100%_-_var(--spacing-gap))_/_2)] xl:basis-[calc((100%_-_var(--spacing-gap)_-_var(--spacing-gap))_/_3)]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
