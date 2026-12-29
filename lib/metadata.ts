import type { Metadata } from "next";

export const SITE_NAME = "CodeBlueprint";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Même format de métadonnées pour toutes les pages
export function createMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "fr_FR",
      type: "website",
      images: [{ url: "/images/og.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
  };
}
