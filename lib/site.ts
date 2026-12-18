function getConfiguredSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin.replace(/\/$/, "") : "";
  } catch {
    return "";
  }
}

export const brand = {
  name: "Beyond Runtime",
  uppercaseName: "BEYOND RUNTIME",
  tagline: "Engineering What's Next.",
  description:
    "Independent exploration of software engineering, artificial intelligence, and emerging technologies.",
  philosophy:
    "Beyond Runtime represents the mindset of an engineer who goes beyond writing code — to understand systems, explore new possibilities, experiment with AI, and turn ideas into real-world impact.",
  colors: {
    blue: "#3382F6",
    violet: "#885CF6",
    navy: "#0A0F1C",
    slate: "#1F2937",
    grey: "#9CA3AF",
    white: "#FFFFFF",
  },
  siteUrl: getConfiguredSiteUrl(),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  social: {
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
  },
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "/articles" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function absoluteUrl(path = "") {
  if (!brand.siteUrl) return undefined;
  return `${brand.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
