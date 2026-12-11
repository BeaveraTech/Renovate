import type { MetadataRoute } from "next";

const publicRoutes = [
  "/",
  "/about",
  "/partner",
  "/watch",
  "/faq",
  "/privacy",
  "/terms",
  "/cookies",
  "/review-policy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return publicRoutes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
  }));
}
