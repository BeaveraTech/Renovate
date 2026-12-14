import { createElement } from "react";
import { render } from "@react-email/components";
import { notFound } from "next/navigation";
import { CraftPartnerWelcome } from "@/emails/CraftPartnerWelcome";
import { PartnerEnquiry } from "@/emails/PartnerEnquiry";
import { WaitlistWelcome } from "@/emails/WaitlistWelcome";

export default async function EmailPreviewsPage() {
  if (process.env.NODE_ENV === "production") notFound();

  const examples = [
    {
      label: "Waitlist welcome — named",
      element: createElement(WaitlistWelcome, { firstName: "Ada" }),
    },
    {
      label: "Waitlist welcome — no name",
      element: createElement(WaitlistWelcome, { firstName: null }),
    },
    {
      label: "Partner enquiry — named",
      element: createElement(PartnerEnquiry, {
        firstName: "Ada",
        companyName: "Chukwu Interiors Ltd",
      }),
    },
    {
      label: "Partner enquiry — company fallback",
      element: createElement(PartnerEnquiry, {
        firstName: null,
        companyName: "Chukwu Interiors Ltd",
      }),
    },
    {
      label: "Craft Partner welcome — named",
      element: createElement(CraftPartnerWelcome, { firstName: "Ada" }),
    },
    {
      label: "Craft Partner welcome — no name",
      element: createElement(CraftPartnerWelcome, { firstName: null }),
    },
  ];

  const rendered = await Promise.all(
    examples.map(async (example) => ({
      ...example,
      html: await render(example.element),
      text: await render(example.element, { plainText: true }),
    })),
  );

  return (
    <main className="bg-bg1 px-gutter py-section text-textdark">
      <div className="mx-auto grid max-w-[var(--container-max)] gap-gap">
        <header>
          <h1 className="text-section-heading font-semibold text-color2">
            Transactional email previews
          </h1>
          <p className="mt-stack-sm text-body">
            Development only. These previews never send email.
          </p>
        </header>
        {rendered.map((example) => (
          <section
            key={example.label}
            className="grid gap-stack-sm rounded-large bg-bgwhite p-card"
          >
            <h2 className="text-title font-semibold text-color2">{example.label}</h2>
            <iframe
              title={example.label}
              srcDoc={example.html}
              loading="lazy"
              className="h-[75dvh] w-full rounded-medium border border-color2"
            />
            <details>
              <summary className="min-h-control cursor-pointer font-semibold text-color2">
                Plain-text version
              </summary>
              <pre className="overflow-x-auto text-small break-words whitespace-pre-wrap text-textdark">
                {example.text}
              </pre>
            </details>
          </section>
        ))}
      </div>
    </main>
  );
}
