import { notFound, permanentRedirect } from "next/navigation";
import { ExpertiseCategoryPage, getExpertiseCategory } from "@/components/ExpertisePages";
import { expertiseCategories } from "@/config/expertise";
import { createPageMetadata } from "@/config/metadata";

const categoryRedirects: Record<string, string> = {
  "design-services": "machining-services",
  "design-services-technical-consultancy": "machining-services",
  "industrial-automation": "automated-machines",
  "precision-machining-fabrication": "fabrication",
};

export function generateStaticParams() {
  const slugs = [...expertiseCategories.map(({ slug }) => slug), ...Object.keys(categoryRedirects)];
  return [...new Set(slugs)].map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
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
  const canonicalSlug = categoryRedirects[slug];
  if (canonicalSlug) permanentRedirect(`/expertise/${canonicalSlug}`);
  const category = getExpertiseCategory(slug);
  if (!category) notFound();
  return <ExpertiseCategoryPage category={category} />;
}
