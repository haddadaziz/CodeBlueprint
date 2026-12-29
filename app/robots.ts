import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";

// Le site n'a pas de page privée, donc on autorise tout.
// On ne bloque surtout pas /_next/ : Google en a besoin pour afficher les pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
