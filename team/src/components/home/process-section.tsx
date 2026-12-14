import { Eyebrow } from "@/components/eyebrow";
import { Reveal } from "@/components/reveal";
import { copy } from "@/content/copy";
import { localeNumber, type Locale } from "@/lib/i18n";
import { displayTracking, shell } from "@/lib/styles";

export function ProcessSection({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section id="process" className="scroll-mt-24 border-b border-line">
      <div className={`${shell} py-16 md:py-24`}>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow locale={locale}>{text.process.eyebrow}</Eyebrow>
              <h2
                className={`mt-4 font-display text-section font-semibold leading-[1.15] ${displayTracking(locale)}`}
              >
                {text.process.title}
              </h2>
            </div>
            <p className="text-sm leading-7 text-muted lg:col-span-4">
              {text.process.lede}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-x-12 md:grid-cols-2">
          {text.process.steps.map((step, index) => (
            <Reveal key={step.title} delay={(index % 2) * 60}>
              <div className="group grid grid-cols-[auto_1fr] gap-5 border-t border-line py-7 md:gap-7 md:py-8">
                <span className="pt-1 font-mono text-[11px] text-muted transition-colors group-hover:text-accent">
                  {localeNumber(String(index + 1).padStart(2, "0"), locale)}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold md:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-7 text-muted">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
