import { notFound } from "next/navigation";
import { IndustrialAutomationCategoryPage, PressMachineDetailPage } from "@/components/ExpertisePages";
import { industrialAutomationSubcategories, pressMachineSubcategories } from "@/config/expertise";
import { createPageMetadata } from "@/config/metadata";

export function generateStaticParams() {
  return [
    ...industrialAutomationSubcategories.map(({ slug }) => ({ category: "industrial-automation", subcategory: slug })),
    ...pressMachineSubcategories.map(({ slug }) => ({ category: "press-machines", subcategory: slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; subcategory: string }> }) {
  const { category, subcategory: slug } = await params;
  const press = pressMachineSubcategories.find((entry) => entry.slug === slug);
  if (category === "press-machines" && press) return createPageMetadata({
    title: `${press.title} | Press Machines`,
    description: press.description,
    path: `/expertise/press-machines/${press.slug}`,
  });
  const subcategory = industrialAutomationSubcategories.find((entry) => entry.slug === slug);
  if (category !== "industrial-automation" || !subcategory) return {};
  return createPageMetadata({
    title: `${subcategory.title} | Industrial Automation`,
    description: subcategory.description,
    path: `/expertise/${category}/${subcategory.slug}`,
  });
}

export default async function ExpertiseSubcategoryRoute({ params }: { params: Promise<{ category: string; subcategory: string }> }) {
  const { category, subcategory: slug } = await params;
  const press = pressMachineSubcategories.find((entry) => entry.slug === slug);
  if (category === "press-machines" && press) return <PressMachineDetailPage press={press} />;
  const subcategory = industrialAutomationSubcategories.find((entry) => entry.slug === slug);
  if (category !== "industrial-automation" || !subcategory) notFound();
  return <IndustrialAutomationCategoryPage category={subcategory} />;
}
