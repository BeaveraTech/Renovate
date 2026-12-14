// Site-wide content constants. Change copy/links here, not inside components.

export const siteConfig = {
  name: "Renovate.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://renovatetv.com",
  company: "Beavera Limited",
  tagline: "You watch, you vote, and a family gets a brand new beginning.",
  description:
    "A live show where Nigeria's top design creatives compete to transform real family homes. You watch, you vote, and one family gets a new beginning.",
  applicationsOpenDate: "Jan 18",
  contact: {
    email: "hello@renovatetv.com",
    whatsapp: "+234 (0) 800 000 0000", // placeholder from design
    location: "Lagos, Nigeria",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Partner With Us", href: "/partner" },
  { label: "Watch", href: "/watch" },
] as const;

export const footerQuickLinks = [
  { label: "Home", href: "/" },
  { label: "About Beavera Limited", href: "/about" },
  { label: "Partner With Us", href: "/partner" },
  { label: "Watch Channel", href: "/watch" },
  { label: "Join Waitlist", href: "#waitlist" }, // opens waitlist modal
  { label: "Privacy Policy", href: "/privacy" },
] as const;

export const footerSupportLinks = [
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/about#contact" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Preference", href: "/cookies" },
  { label: "Review Policy", href: "/review-policy" },
] as const;

export const socialLinks = {
  facebook: {
    platform: "facebook",
    label: "Facebook",
    href: "https://facebook.com/profile.php?id=61596450786706",
    handle: "",
  },
  twitter: {
    platform: "twitter",
    label: "X / Twitter",
    href: "https://x.com/renovate_hq",
    handle: "",
  },
  linkedin: {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/company/renovatehq",
    handle: "",
  },
  instagram: {
    platform: "instagram",
    label: "Instagram",
    href: "https://instagram.com/renovate_hq",
    handle: "@renovate_hq",
  },
  tiktok: {
    platform: "tiktok",
    label: "TikTok",
    href: "https://tiktok.com/@renovate.hq",
    handle: "@renovate.hq",
  },
  whatsapp: {
    platform: "whatsapp",
    label: "WhatsApp",
    href: "https://whatsapp.com/channel/0029Vb9WDr9LSmbgf7AZYl0n",
    handle: "Renovate Update",
  },
  youtube: {
    platform: "youtube",
    label: "YouTube",
    href: "https://youtube.com/@renovatehq",
    handle: "",
  },
} as const;

export const orderedSocialLinks = [
  socialLinks.facebook,
  socialLinks.twitter,
  socialLinks.linkedin,
  socialLinks.instagram,
  socialLinks.whatsapp,
  socialLinks.tiktok,
] as const;
