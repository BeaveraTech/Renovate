import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/icons";
import type { socialLinks } from "@/config/site";

type SocialPlatform = (typeof socialLinks)[keyof typeof socialLinks]["platform"];

const iconByPlatform = {
  facebook: FacebookIcon,
  twitter: XIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  whatsapp: WhatsAppIcon,
  tiktok: TikTokIcon,
  youtube: YouTubeIcon,
} satisfies Record<SocialPlatform, typeof FacebookIcon>;

export interface SocialIconProps {
  platform: SocialPlatform;
  className?: string;
}

export function SocialIcon({ platform, className }: SocialIconProps) {
  const Icon = iconByPlatform[platform];
  return <Icon className={className} />;
}
