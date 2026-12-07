import { notFound } from "next/navigation";
import { SpecialtyView } from "./specialty-view";
import { fa } from "@/content/fa";

export default async function SpecialtyPage({ params }: PageProps<"/specialties/[slug]">) {
  const { slug } = await params;
  const exists = fa.specialties.items.some((item) => item.slug === slug);
  if (!exists) notFound();
  return <SpecialtyView slug={slug} />;
}
