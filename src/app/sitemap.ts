import type { MetadataRoute } from "next";
import { isDemoMode } from "@/config/server";
import { siteConfig } from "@/config/site";
import { getProperties } from "@/data/properties";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/imoveis", "/vender", "/sobre", "/contato", "/privacidade", "/cookies"];
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    changeFrequency: route === "/imoveis" ? "daily" : "monthly",
    priority: route === "" ? 1 : route === "/imoveis" ? 0.9 : 0.6,
  }));

  if (isDemoMode) return entries;

  const properties = await getProperties();
  return [
    ...entries,
    ...properties.map((property) => ({
      url: `${siteConfig.siteUrl}/imoveis/${property.slug}`,
      lastModified: property.updatedAt,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];
}
