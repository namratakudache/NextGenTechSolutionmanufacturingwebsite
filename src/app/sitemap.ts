import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url.replace(/\/+$/, "");
  return ["/", "/about", "/solutions", "/contact", "/career"].map((path) => ({
    url: `${baseUrl}${path}`,
  }));
}
