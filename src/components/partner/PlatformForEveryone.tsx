import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { partnerContent } from "@/content/partner";
import Image from "next/image";

export function PlatformForEveryone() {
  return (
    <section className="bg-bgwhite py-pad-lg">
      <Container>
        <SectionHeading
          title={partnerContent.platform.title}
          description={partnerContent.platform.description}
          className="mb-pad-md w-full max-w-[966px]"
        />
        <div className="grid gap-pad-xs sm:grid-cols-3">
          {partnerContent.platform.images.map((image, index) => (
            <Image
              role="img"
              key={`${image.alt}-${index}`}
              src={image.src}
              alt={image.alt}
              aria-label={image.alt}
              width={image.width}
              height={image.height}
              className="aspect-video overflow-hidden rounded-large object-cover"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
