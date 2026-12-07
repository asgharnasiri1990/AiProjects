import { Eyebrow } from "@/components/eyebrow";
import { WorkShowcase } from "@/components/home/work-showcase";
import { Reveal } from "@/components/reveal";
import { copy } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { shell } from "@/lib/styles";

export function WorkSection({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-24 border-b border-line"
    >
      <div className={`${shell} py-16 md:py-24`}>
        <Reveal>
          <Eyebrow locale={locale}>{text.work.eyebrow}</Eyebrow>
        </Reveal>

        <Reveal delay={80} className="mt-6">
          <WorkShowcase locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}
