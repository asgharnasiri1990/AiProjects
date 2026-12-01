import { notFound } from "next/navigation";
import { CaseView } from "./case-view";
import { fa } from "@/content/fa";

export default async function CasePage({ params }: PageProps<"/cases/[slug]">) {
  const { slug } = await params;
  const exists = fa.cases.items.some((item) => item.slug === slug);
  if (!exists) notFound();
  return <CaseView slug={slug} />;
}
