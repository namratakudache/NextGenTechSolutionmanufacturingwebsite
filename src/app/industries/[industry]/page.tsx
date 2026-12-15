import { notFound } from "next/navigation";
import { getIndustry, IndustryDetailPage } from "@/components/IndustriesPages";
import { industries } from "@/config/industries";
import { createPageMetadata } from "@/config/metadata";

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ industry: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string }> }) {
  const { industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return createPageMetadata({
    title: `${industry.title} Engineering Solutions`,
    description: industry.description,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryPage({ params }: { params: Promise<{ industry: string }> }) {
  const { industry: slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  return <IndustryDetailPage industry={industry} />;
}
