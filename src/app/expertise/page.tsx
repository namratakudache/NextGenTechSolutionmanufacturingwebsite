import { ExpertiseLandingPage } from "@/components/ExpertisePages";
import { createPageMetadata } from "@/config/metadata";

export const metadata = createPageMetadata({
  title: "Engineering Expertise & Industrial Capabilities",
  description: "Explore machining, fabrication, automated machines, and engineered solutions for factory automation at Nextgen Tech Solution.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return <ExpertiseLandingPage />;
}
