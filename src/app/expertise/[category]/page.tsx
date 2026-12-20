import { notFound, permanentRedirect } from "next/navigation";
import { ExpertiseCategoryPage, IndustrialAutomationOverviewPage, PressMachinesOverviewPage, getExpertiseCategory } from "@/components/ExpertisePages";
import { expertiseCategories } from "@/config/expertise";
import { createPageMetadata } from "@/config/metadata";

const categoryRedirects: Record<string, string> = {
  "design-services": "machining-services",
  "design-services-technical-consultancy": "machining-services",
  "precision-machining-fabrication": "fabrication",
};

export function generateStaticParams() {
  const slugs = [...expertiseCategories.map(({ slug }) => slug), "industrial-automation", ...Object.keys(categoryRedirects)];
  return [...new Set(slugs)].map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  if (slug === "industrial-automation") return createPageMetadata({
    title: "Industrial Automation Systems & Solutions",
    description: "Explore assembly, machining, marking, testing, robotics, material handling, and end-of-line automation capabilities.",
    path: "/expertise/industrial-automation",
  });
  if (slug === "press-machines") return createPageMetadata({
    title: "Press Machines | Industrial Press Systems",
    description: "Explore hydraulic, pneumatic, and hydro-pneumatic press machine systems for manufacturing operations.",
    path: "/expertise/press-machines",
  });
  const category = getExpertiseCategory(categoryRedirects[slug] ?? slug);
  if (!category) return {};
  return createPageMetadata({
    title: `${category.title} | Engineering Capabilities`,
    description: category.description,
    path: `/expertise/${category.slug}`,
  });
}

export default async function ExpertiseDetailPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  if (slug === "industrial-automation") return <IndustrialAutomationOverviewPage />;
  if (slug === "press-machines") return <PressMachinesOverviewPage />;
  const canonicalSlug = categoryRedirects[slug];
  if (canonicalSlug) permanentRedirect(`/expertise/${canonicalSlug}`);
  const category = getExpertiseCategory(slug);
  if (!category) notFound();
  return <ExpertiseCategoryPage category={category} />;
}
