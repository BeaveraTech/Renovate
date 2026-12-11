import { Container } from "@/components/layout/Container";
import { PartnerPackForm } from "@/features/partner-pack/PartnerPackForm";
import { partnerContent } from "@/content/partner";

export function PartnerPackSection() {
  return (
    <section className="bg-bgwhite py-[24px] md:py-0 md:pt-[60px] md:pb-0">
      <Container>
        <div className="mx-auto rounded-large bg-color2 p-card text-bgwhite">
          <div className="mb-stack-lg grid justify-items-center gap-stack-sm text-center">
            <h2 className="text-[24px] text-bgwhite md:text-[32px]">{partnerContent.pack.title}</h2>
            <p className="max-w-content text-[16px] text-textlight md:text-[20px]">
              {partnerContent.pack.description}
            </p>
          </div>
          <PartnerPackForm
            submitLabel={partnerContent.pack.submitLabel}
            labels={partnerContent.pack.fields}
            dark
          />
        </div>
      </Container>
    </section>
  );
}
