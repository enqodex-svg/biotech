import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Biotech & Longevity — Understand Life, Decode Aging",
    template: "%s | Biotech & Longevity",
  },
  description:
    "An interactive biotechnology, longevity and aging-research platform. Learn the science, explore interactive models, and follow evidence with clear labels for what is established, preclinical, human, or speculative.",
  keywords: [
    "biotechnology",
    "longevity",
    "aging",
    "CRISPR",
    "stem cells",
    "senescence",
    "telomeres",
    "biotech education",
  ],
  applicationName: "Biotech & Longevity",
  openGraph: {
    type: "website",
    title: "Biotech & Longevity — Understand Life, Decode Aging",
    description:
      "Interactive biotechnology and longevity research education with evidence-labeled science and simulations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Biotech & Longevity",
    description:
      "Understand life, decode aging, and explore the science of longevity with evidence-labeled interactive learning.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#040a0d",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <a href="#main" className="skip-link">Skip to main content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
