import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { FaqInteractive } from "@/components/faq/FaqInteractive";
import { faqPage } from "@/content/faq";

export const metadata: Metadata = {
  title: { absolute: faqPage.metaTitle },
  description: faqPage.metaDescription,
};

export default function FaqPage() {
  return (
    <main className="flex-1 bg-bgwhite">
      <Section background="bgwhite" className="py-section">
        <Container>
          <FaqInteractive />
        </Container>
      </Section>
    </main>
  );
}
