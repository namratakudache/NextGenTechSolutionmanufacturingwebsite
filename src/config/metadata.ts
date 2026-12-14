import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({ title, description, path }: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
    },
    twitter: { card: "summary", title: `${title} | ${site.name}`, description },
  };
}
