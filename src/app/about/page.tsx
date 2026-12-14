import { Intro } from "@/components/Sections";
import { createPageMetadata } from "@/config/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description: "Learn about Nextgen Tech Solution's approach to precision engineering, CNC machining, industrial automation, and customer project requirements.",
  path: "/about",
});

export default function AboutPage() {
  return <Intro />;
}
