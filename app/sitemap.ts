import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { projects } from "@/lib/projects";
import { brand } from "@/lib/site";

/** Canonical URLs are emitted only after a real public origin is configured. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!brand.siteUrl) return [];
  const routes = ["", "/articles", "/projects", "/about", "/contact"];
  const contentRoutes = [
    ...articles.map((article) => `/articles/${article.slug}`),
    ...projects.map((project) => `/projects/${project.slug}`),
  ];
  return [...routes, ...contentRoutes].map((route) => ({ url: `${brand.siteUrl}${route}` }));
}
