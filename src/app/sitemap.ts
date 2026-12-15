import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/+$/, "");
  return [
    "/", "/about", "/expertise", "/expertise/machining-services", "/expertise/fabrication",
    "/expertise/automated-machines", "/expertise/engineered-solutions", "/industries",
    "/industries/automotive", "/industries/automation", "/industries/general-industrial",
    "/industries/oil-and-gas", "/industries/food", "/industries/consumer-appliances", "/contact", "/career",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}
