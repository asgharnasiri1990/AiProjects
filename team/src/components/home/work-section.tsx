import { Eyebrow } from "@/components/eyebrow";
import { WorkShowcase } from "@/components/home/work-showcase";
import { Reveal } from "@/components/reveal";
import { copy } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { displayTracking, shell } from "@/lib/styles";

export function WorkSection({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section id="work" className="scroll-mt-24 border-b border-line">
      <div className={`${shell} py-16 md:py-24`}>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow locale={locale}>{text.work.eyebrow}</Eyebrow>
              <h2
                className={`mt-4 max-w-[20ch] font-display text-section font-semibold leading-[1.1] ${displayTracking(locale)}`}
              >
                {text.work.title}
              </h2>
            </div>
            <p className="text-sm leading-7 text-muted lg:col-span-4">
              {text.work.lede}
            </p>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <WorkShowcase locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}
