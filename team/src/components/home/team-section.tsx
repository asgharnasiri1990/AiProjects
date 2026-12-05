import { Eyebrow } from "@/components/eyebrow";
import { TeamOrbit } from "@/components/home/team-orbit";
import { Reveal } from "@/components/reveal";
import { copy } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { displayTracking, shell } from "@/lib/styles";

export function TeamSection({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section id="team" className="scroll-mt-24 border-b border-line">
      <div className={`${shell} py-16 md:py-24`}>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow locale={locale}>{text.team.eyebrow}</Eyebrow>
              <h2
                className={`mt-4 max-w-[18ch] font-display text-section font-semibold leading-[1.1] ${displayTracking(locale)}`}
              >
                {text.team.title}
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-7 text-muted">{text.team.lede}</p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {text.team.count}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <TeamOrbit locale={locale} />
        </Reveal>
      </div>
    </section>
  );
}
