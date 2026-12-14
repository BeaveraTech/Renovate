import { emailFooter, waitlistEmail } from "@/content/emails";
import { EmailLayout } from "./EmailLayout";

export interface WaitlistWelcomeProps {
  firstName: string | null;
}

export function WaitlistWelcome({ firstName }: WaitlistWelcomeProps) {
  return (
    <EmailLayout
      content={waitlistEmail}
      footerReason={emailFooter.reason.waitlist}
      firstName={firstName}
    />
  );
}
