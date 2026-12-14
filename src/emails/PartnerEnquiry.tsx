import { emailFooter, partnerEmail } from "@/content/emails";
import { EmailLayout } from "./EmailLayout";

export interface PartnerEnquiryProps {
  firstName: string | null;
  companyName: string;
}

export function PartnerEnquiry({ firstName, companyName }: PartnerEnquiryProps) {
  return (
    <EmailLayout
      content={partnerEmail}
      footerReason={emailFooter.reason.partner}
      firstName={firstName}
      companyName={companyName}
    />
  );
}
