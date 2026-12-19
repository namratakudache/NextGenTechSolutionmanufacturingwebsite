import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { expertiseCategories, industrialAutomationSubcategories } from "@/config/expertise";
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/+$/, "");
  const expertisePaths = expertiseCategories.map(({ slug }) => `/expertise/${slug}`);
  const automationPaths = industrialAutomationSubcategories.flatMap((subcategory) => [
    `/expertise/automated-machines/${subcategory.slug}`,
    ...subcategory.items.map((item) => `/expertise/automated-machines/${subcategory.slug}/${item.slug}`),
  ]);
  return [
    "/", "/about", "/expertise", ...expertisePaths, ...automationPaths, "/industries",
    "/contact", "/career",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}
