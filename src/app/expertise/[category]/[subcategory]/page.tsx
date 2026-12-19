import { notFound } from "next/navigation";
import { ExpertiseSubcategoryPage } from "@/components/ExpertisePages";
import { industrialAutomationSubcategories } from "@/config/expertise";
import { createPageMetadata } from "@/config/metadata";

export function generateStaticParams() {
  return industrialAutomationSubcategories.map(({ slug }) => ({ category: "automated-machines", subcategory: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; subcategory: string }> }) {
  const { category, subcategory: slug } = await params;
  const subcategory = industrialAutomationSubcategories.find((entry) => entry.slug === slug);
  if (category !== "automated-machines" || !subcategory) return {};
  return createPageMetadata({
    title: `${subcategory.title} | Industrial Automation`,
    description: subcategory.description,
    path: `/expertise/${category}/${subcategory.slug}`,
  });
}

export default async function ExpertiseSubcategoryRoute({ params }: { params: Promise<{ category: string; subcategory: string }> }) {
  const { category, subcategory: slug } = await params;
  const subcategory = industrialAutomationSubcategories.find((entry) => entry.slug === slug);
  if (category !== "automated-machines" || !subcategory) notFound();
  return <ExpertiseSubcategoryPage subcategory={subcategory} />;
}
