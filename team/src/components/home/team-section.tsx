import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { MemberCard } from "@/components/member-card";
import { Reveal } from "@/components/reveal";
import { copy } from "@/content/copy";
import { members } from "@/content/team";
import { localeNumber, type Locale } from "@/lib/i18n";
import { displayTracking, focusRing, shell } from "@/lib/styles";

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

        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member, index) => (
            <Reveal
              key={member.slug}
              delay={(index % 3) * 70}
              className="h-full"
            >
              <MemberCard member={member} index={index} locale={locale} />
            </Reveal>
          ))}

          <Reveal
            delay={(members.length % 3) * 70}
            className="h-full sm:col-span-1 lg:col-span-2"
          >
            <Link
              href={`/${locale}#contact`}
              className={`group flex h-full min-h-[280px] flex-col justify-between border border-line bg-[linear-gradient(155deg,rgba(240,162,76,0.16),rgba(13,13,13,0.72))] p-6 text-ink transition-colors hover:border-accent/50 md:p-8 ${focusRing}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {localeNumber(members.length + 1, locale)} —{" "}
                  {text.team.ctaLabel}
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <div className="my-auto max-w-xl py-10">
                <h3 className="font-display text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
                  {text.team.ctaTitle}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-muted md:text-base">
                  {text.team.ctaBody}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium text-accent">
                  {text.team.ctaAction}
                  <ArrowRight size={14} className="rtl:-scale-x-100" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
