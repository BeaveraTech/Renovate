import { socialLinks, siteConfig } from "@/config/site";
import type { EmailButtonTarget } from "@/content/emails";

export type EmailTemplateName = "waitlist-welcome" | "partner-enquiry" | "craft-partner-welcome";

const publicSiteFallback = "https://renovateshow.ng";

export function getEmailSiteUrl(): string {
  try {
    const url = new URL(siteConfig.url);
    const isLocalHost =
      url.hostname === "localhost" ||
      url.hostname === "127.0.0.1" ||
      url.hostname === "0.0.0.0" ||
      url.hostname === "::1" ||
      url.hostname.endsWith(".local");

    return isLocalHost ? publicSiteFallback : url.origin;
  } catch {
    return publicSiteFallback;
  }
}

export function getEmailTargetUrl(
  target: EmailButtonTarget,
  siteUrl = getEmailSiteUrl(),
  guideUrl = process.env.EMAIL_GUIDE_URL,
): string | undefined {
  if (target === "guide") {
    if (!guideUrl?.trim() || guideUrl.trim() === "#") return undefined;
    try {
      return getWebUrl(new URL(guideUrl, siteUrl).toString());
    } catch {
      return undefined;
    }
  }

  const path = target === "about" ? "/about" : "/";
  return new URL(path, siteUrl).toString();
}

export function getEmailSocialLinks() {
  return [
    socialLinks.facebook,
    socialLinks.twitter,
    socialLinks.linkedin,
    socialLinks.instagram,
    socialLinks.tiktok,
    socialLinks.whatsapp,
    socialLinks.youtube,
  ].flatMap((social) => {
    const href = getWebUrl(social.href);
    return href ? [{ ...social, href }] : [];
  });
}

export function getWebUrl(value: string | undefined): string | undefined {
  if (!value || value.trim() === "#") return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}
