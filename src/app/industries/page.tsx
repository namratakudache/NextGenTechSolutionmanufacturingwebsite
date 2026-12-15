import { IndustriesLandingPage } from "@/components/IndustriesPages";
import { createPageMetadata } from "@/config/metadata";

export const metadata = createPageMetadata({
  title: "Industries We Serve",
  description: "Explore the industries supported by Nextgen Tech Solution's engineering, manufacturing, and automation capabilities.",
  path: "/industries",
});

export default function IndustriesPage() {
  return <IndustriesLandingPage />;
}
