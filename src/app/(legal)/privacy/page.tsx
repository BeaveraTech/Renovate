import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/legal/LegalPlaceholder";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy information for Renovate. website visitors.",
};
export default function PrivacyPage() {
  return <LegalPlaceholder title="Privacy Policy" />;
}
