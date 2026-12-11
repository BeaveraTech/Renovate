import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { aboutContent } from "@/content/about";

export function Team() {
  return (
    <section className="bg-bg1 pb-section">
      <Container>
        <h2 className="mx-auto mb-[34px] w-fit border-b border-color1 px-stack-sm text-center text-header">
          {aboutContent.team.title}
        </h2>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-gap">
          {aboutContent.team.members.map((member, index) => (
            <article
              key={`${member.role}-${index}`}
              className="w-full shrink-0 rounded-[8px] bg-bgwhite p-[16px] shadow-card sm:basis-[calc((100%_-_var(--spacing-gap))_/_2)] md:basis-[calc((100%_-_var(--spacing-gap)_-_var(--spacing-gap))_/_3)] xl:basis-[calc((100%_-_var(--spacing-gap)_-_var(--spacing-gap)_-_var(--spacing-gap))_/_4)]"
            >
              <Image
                src={member.src}
                alt={member.imageAlt}
                width={400}
                height={400}
                // fill
                // sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="mb-[24px] h-[192px] w-full rounded-[8px] object-cover"
              />
              <h3 className="text-[16px]">{member.name}</h3>
              <p className="text-[12px] text-color1">{member.role}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
