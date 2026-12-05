import { Eyebrow } from "@/components/eyebrow";
import { Reveal } from "@/components/reveal";
import { copy } from "@/content/copy";
import { localeNumber, type Locale } from "@/lib/i18n";
import { displayTracking, shell } from "@/lib/styles";

export function ServicesSection({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section id="services" className="scroll-mt-24 border-b border-line">
      <div className={`${shell} py-16 md:py-24`}>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow locale={locale}>{text.services.eyebrow}</Eyebrow>
              <h2
                className={`mt-4 max-w-[18ch] font-display text-section font-semibold leading-[1.1] ${displayTracking(locale)}`}
              >
                {text.services.title}
              </h2>
            </div>
            <p className="text-sm leading-7 text-muted lg:col-span-4">
              {text.services.lede}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {text.services.items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 60} className="h-full">
              <article className="group h-full bg-canvas p-5 transition-colors duration-300 hover:bg-surface md:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-muted">
                    {localeNumber(String(index + 1).padStart(2, "0"), locale)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent opacity-40 transition-opacity group-hover:opacity-100"
                  />
                </div>
                <h3 className="mt-7 font-display text-lg font-semibold leading-snug md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12px] leading-6 text-muted">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
