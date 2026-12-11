import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/legal/LegalPlaceholder";

export const metadata: Metadata = {
  title: "Cookie Preference",
  description: "Cookie information and preferences for Renovate. website visitors.",
};
export default function CookiesPage() {
  return <LegalPlaceholder title="Cookie Preference" />;
}
