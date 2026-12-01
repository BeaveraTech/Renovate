import { Container } from "@/components/layout/Container";
import { PartnerPackForm } from "@/features/partner-pack/PartnerPackForm";
import { partnerContent } from "@/content/partner";

export function PartnerPackSection() {
  return (
    <section className="bg-bgwhite pt-pad-lg">
      <Container>
        <div className="mx-auto rounded-large bg-color2 p-pad-md text-bgwhite sm:p-pad-lg sm:px-[90px]">
          <div className="mb-pad-lg grid justify-items-center gap-pad-xs text-center">
            <h2 className="text-header text-bgwhite">{partnerContent.pack.title}</h2>
            <p className="max-w-818 text-copy-24 text-textlight">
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
