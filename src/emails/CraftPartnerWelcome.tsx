import { craftPartnerEmail, emailFooter } from "@/content/emails";
import { EmailLayout } from "./EmailLayout";

export interface CraftPartnerWelcomeProps {
  firstName: string | null;
}

export function CraftPartnerWelcome({ firstName }: CraftPartnerWelcomeProps) {
  return (
    <EmailLayout
      content={craftPartnerEmail}
      footerReason={emailFooter.reason.craft}
      firstName={firstName}
    />
  );
}
