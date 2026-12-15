import { notFound } from "next/navigation";
import { ExpertiseCategoryPage, getExpertiseCategory } from "@/components/ExpertisePages";
import { expertiseCategories } from "@/config/expertise";
import { createPageMetadata } from "@/config/metadata";

export function generateStaticParams() {
  return expertiseCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getExpertiseCategory(slug);
  if (!category) return {};
  return createPageMetadata({
    title: `${category.title} | Engineering Capabilities`,
    description: category.description,
    path: `/expertise/${category.slug}`,
  });
}

export default async function ExpertiseDetailPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getExpertiseCategory(slug);
  if (!category) notFound();
  return <ExpertiseCategoryPage category={category} />;
}
