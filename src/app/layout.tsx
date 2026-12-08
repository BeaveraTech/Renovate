import type { Metadata, Viewport } from "next";
import { inter, playfairDisplay, plusJakartaSans } from "@/lib/fonts";
import { siteConfig } from "@/config/site";
import { ModalProvider } from "@/components/modals/ModalProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Renovate.",
    template: "%s | Renovate.",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Renovate.",
    description: siteConfig.description,
    images: [
      { url: "/images/shared/og-placeholder.svg", alt: "Renovate. home transformation show" },
    ],
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ModalProvider>
          <Navbar />
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </ModalProvider>
      </body>
    </html>
  );
}
