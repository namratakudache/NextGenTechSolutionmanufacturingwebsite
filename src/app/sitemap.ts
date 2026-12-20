import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { expertiseCategories, industrialAutomationSubcategories, pressMachineSubcategories } from "@/config/expertise";
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/+$/, "");
  const expertisePaths = expertiseCategories.map(({ slug }) => `/expertise/${slug}`);
  const automationPaths = [
    "/expertise/industrial-automation",
    ...industrialAutomationSubcategories.map(({ slug }) => `/expertise/industrial-automation/${slug}`),
  ];
  const pressPaths = [
    "/expertise/press-machines",
    ...pressMachineSubcategories.map(({ slug }) => `/expertise/press-machines/${slug}`),
  ];
  return [
    "/", "/about", "/expertise", ...expertisePaths, ...automationPaths, ...pressPaths, "/industries",
    "/contact", "/career",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}
