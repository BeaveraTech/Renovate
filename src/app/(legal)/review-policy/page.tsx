import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/legal/LegalPlaceholder";

export const metadata: Metadata = {
  title: "Review Policy",
  description: "Review policy information for Renovate. website visitors.",
};
export default function ReviewPolicyPage() {
  return <LegalPlaceholder title="Review Policy" />;
}
