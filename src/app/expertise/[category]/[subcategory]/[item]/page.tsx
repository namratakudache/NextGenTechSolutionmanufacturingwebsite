import { notFound } from "next/navigation";
import { ExpertiseSubcategoryPage } from "@/components/ExpertisePages";
import { industrialAutomationSubcategories } from "@/config/expertise";
import { createPageMetadata } from "@/config/metadata";

export function generateStaticParams() {
  return industrialAutomationSubcategories.flatMap((subcategory) => subcategory.items.map((item) => ({
    category: "automated-machines",
    subcategory: subcategory.slug,
    item: item.slug,
  })));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; subcategory: string; item: string }> }) {
  const { category, subcategory: subcategorySlug, item: itemSlug } = await params;
  const subcategory = industrialAutomationSubcategories.find((entry) => entry.slug === subcategorySlug);
  const item = subcategory?.items.find((entry) => entry.slug === itemSlug);
  if (category !== "automated-machines" || !subcategory || !item) return {};
  return createPageMetadata({
    title: `${item.title} | ${subcategory.title}`,
    description: `${item.title} details for Industrial Automation.`,
    path: `/expertise/${category}/${subcategory.slug}/${item.slug}`,
  });
}

export default async function ExpertiseApplicationRoute({ params }: { params: Promise<{ category: string; subcategory: string; item: string }> }) {
  const { category, subcategory: subcategorySlug, item: itemSlug } = await params;
  const subcategory = industrialAutomationSubcategories.find((entry) => entry.slug === subcategorySlug);
  const item = subcategory?.items.find((entry) => entry.slug === itemSlug);
  if (category !== "automated-machines" || !subcategory || !item) notFound();
  return <ExpertiseSubcategoryPage subcategory={subcategory} item={item} />;
}
