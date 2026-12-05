import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/cta-band";
import { Hero } from "@/components/home/hero";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { TeamSection } from "@/components/home/team-section";
import { WorkSection } from "@/components/home/work-section";
import { isLocale } from "@/lib/i18n";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <Hero locale={locale} />
      <ServicesSection locale={locale} />
      <WorkSection locale={locale} />
      <TeamSection locale={locale} />
      <ProcessSection locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}
