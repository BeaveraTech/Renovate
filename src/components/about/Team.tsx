import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { aboutContent } from "@/content/about";

export function Team() {
  return (
    <section className="bg-bg1 pb-[100px]">
      <Container>
        <h2 className="mx-auto mb-pad-md w-fit border-b border-color1 px-[10px] text-center text-header">
          {aboutContent.team.title}
        </h2>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-pad-xs sm:grid-cols-2 lg:grid-cols-4">
          {aboutContent.team.members.map((member, index) => (
            <article
              key={`${member.role}-${index}`}
              className={`rounded-medium bg-bgwhite p-pad-xs shadow-card ${
                index === 4 ? "lg:col-start-2" : index === 5 ? "lg:col-start-3" : ""
              }`}
            >
              <div className="relative mb-pad-xs aspect-video overflow-hidden rounded-small bg-bg1">
                <Image
                  src="/images/about/team-placeholder.svg"
                  alt={member.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <h3 className="text-title">{member.name}</h3>
              <p className="text-subtitle text-color1">{member.role}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
