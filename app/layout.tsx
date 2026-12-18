import type { Metadata, Viewport } from "next";
import "@fontsource/sora/300.css";
import "@fontsource/sora/400.css";
import "@fontsource/sora/500.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "./globals.css";
import { brand } from "@/lib/site";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { JsonLd } from "./components/JsonLd";

export const metadata: Metadata = {
  metadataBase: brand.siteUrl ? new URL(brand.siteUrl) : undefined,
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s — ${brand.name}`,
  },
  description: brand.description,
  ...(brand.siteUrl ? { alternates: { canonical: brand.siteUrl } } : {}),
  applicationName: brand.name,
  keywords: ["software engineering", "AI engineering", "system design", "agentic AI", "emerging technology"],
  openGraph: {
    type: "website",
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.description,
    siteName: brand.name,
    ...(brand.siteUrl ? { url: brand.siteUrl } : {}),
    ...(brand.siteUrl ? { images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: "Beyond Runtime — Engineering What's Next" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.description,
    ...(brand.siteUrl ? { images: ["/brand/og-image.png"] } : {}),
  },
  icons: {
    icon: [{ url: "/brand/icon-192.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/brand/icon-192.png", sizes: "192x192" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0F1C",
  colorScheme: "dark",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: brand.name,
  description: brand.description,
  ...(brand.siteUrl ? { url: brand.siteUrl } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={websiteSchema} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
