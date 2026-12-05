import type { MetadataRoute } from "next";
import { siteMeta } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/solutions",
    "/products",
    "/industries",
    "/resources",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${siteMeta.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
