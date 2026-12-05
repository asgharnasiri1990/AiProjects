import { Eyebrow } from "@/components/eyebrow";
import { OrbitMark } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { copy } from "@/content/copy";
import { localeNumber, type Locale } from "@/lib/i18n";
import { displayTracking, shell } from "@/lib/styles";

export function ProcessSection({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section id="process" className="scroll-mt-24 border-b border-line">
      <div className={`${shell} grid gap-12 py-16 md:py-24 lg:grid-cols-12`}>
        <div className="lg:col-span-4 lg:self-start">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <Eyebrow locale={locale}>{text.process.eyebrow}</Eyebrow>
              <h2
                className={`mt-4 max-w-[14ch] font-display text-section font-semibold leading-[1.12] ${displayTracking(locale)}`}
              >
                {text.process.title}
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
                {text.process.lede}
              </p>
              <OrbitMark
                size={190}
                className="mt-10 hidden text-line-strong lg:block"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {text.process.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 60}>
              <div className="group grid grid-cols-[auto_1fr] gap-5 border-t border-line py-7 md:gap-9 md:py-8">
                <span className="pt-1 font-mono text-[11px] text-muted transition-colors group-hover:text-accent">
                  {localeNumber(String(index + 1).padStart(2, "0"), locale)}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-7 text-muted">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </section>
  );
}
