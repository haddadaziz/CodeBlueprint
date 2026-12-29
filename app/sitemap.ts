import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { patterns } from "@/data/patterns";
import { SITE_URL } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/patterns` },
    ...categories.map((category) => ({ url: `${SITE_URL}/categories/${category.slug}` })),
    ...patterns.map((pattern) => ({ url: `${SITE_URL}/patterns/${pattern.slug}` })),
  ];
}
