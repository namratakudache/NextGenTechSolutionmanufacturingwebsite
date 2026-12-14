import { Solutions } from "@/components/Sections";
import { createPageMetadata } from "@/config/metadata";

export const metadata = createPageMetadata({
  title: "Industrial Automation & Precision Machining Solutions",
  description: "Explore design services, industrial automation, precision components machining, fabrication, fixtures, and custom engineering.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <Solutions />
  );
}
