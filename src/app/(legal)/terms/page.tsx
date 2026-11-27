import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/legal/LegalPlaceholder";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Renovate. website.",
};
export default function TermsPage() {
  return <LegalPlaceholder title="Terms" />;
}
