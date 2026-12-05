import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { copy } from "@/content/copy";
import { initials, members, team } from "@/content/team";
import type { Locale } from "@/lib/i18n";
import { displayTracking, focusRing, latinLabel } from "@/lib/styles";

export function TeamOrbit({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const nodes = members.map((member, index) => {
    const angle = (360 / members.length) * index;
    const radians = (angle * Math.PI) / 180;
    return {
      member,
      x: 50 + 39 * Math.sin(radians),
      y: 50 - 35 * Math.cos(radians),
    };
  });

  return (
    <>
      <div className="arta-team-map hidden lg:block">
        <svg
          className="arta-team-spokes"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {nodes.map(({ member, x, y }) => (
            <line
              key={member.slug}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <div className="arta-team-orbit" aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="none">
            <circle
              cx="50"
              cy="50"
              r="47"
              stroke="currentColor"
              strokeWidth="0.35"
              strokeDasharray="1 3"
            />
            <path d="M50 1.8 47.2 6.6h5.6L50 1.8Z" fill="currentColor" />
            <path d="M50 98.2 47.2 93.4h5.6L50 98.2Z" fill="currentColor" />
          </svg>
        </div>

        <div className="arta-team-hub">
          <span
            className={`arta-team-hub-label ${latinLabel(locale, "tracking-[0.16em]")}`}
          >
            {text.team.core}
          </span>
          <BrandMark size={42} />
          <span className="arta-team-hub-name">{team.name[locale]}</span>
          <span className="arta-team-hub-sub">
            {text.team.count} · {team.location[locale]}
          </span>
        </div>

        {nodes.map(({ member, x, y }, index) => (
          <Link
            key={member.slug}
            href={`/${locale}/team/${member.slug}`}
            className="arta-team-node group focus-visible:outline-none"
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-label={`${member.name[locale]} — ${member.role[locale]}`}
          >
            <span className="arta-team-avatar group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-canvas">
              {member.photo ? (
                <Image
                  src={member.photo}
                  alt=""
                  fill
                  sizes="132px"
                  className="object-cover object-top"
                />
              ) : (
                <span className="arta-team-initials">{initials(member)}</span>
              )}
            </span>
            <span className="arta-team-meta">
              <span className="arta-team-name">
                {member.name[locale]}
                {index === 0 ? (
                  <span className="arta-team-lead" aria-hidden="true" />
                ) : null}
              </span>
              <span className="arta-team-role">{member.role[locale]}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-md md:max-w-2xl lg:hidden">
        <div className="flex items-center gap-4 rounded-2xl border border-line bg-[linear-gradient(155deg,rgba(240,162,76,0.12),rgba(13,13,13,0.82))] p-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-accent/30 bg-surface">
            <BrandMark size={30} />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-lg font-semibold leading-tight">
              {team.name[locale]}
            </span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              {text.team.count} · {team.location[locale]}
            </span>
          </span>
        </div>

        <div aria-hidden="true" className="ms-4 h-7 w-px bg-line/70" />
        <ol className="relative ms-4 border-s border-line/70 ps-6">
          {members.map((member) => (
            <li key={member.slug} className="relative pb-4 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -start-6 top-9 h-px w-6 bg-line/70"
              />
              <Link
                href={`/${locale}/team/${member.slug}`}
                className="group flex items-center gap-4 rounded-xl border border-transparent p-2 transition-colors hover:border-line hover:bg-surface/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                aria-label={`${member.name[locale]} — ${member.role[locale]}`}
              >
                <span className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-surface">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span className="arta-team-initials">{initials(member)}</span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate font-display text-sm font-semibold leading-tight ${displayTracking(locale)}`}
                  >
                    {member.name[locale]}
                  </span>
                  <span className="mt-1 block text-[11px] text-muted">
                    {member.role[locale]}
                  </span>
                </span>
                <ArrowRight
                  size={14}
                  className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ol>
      </div>

      <div className="mx-auto mt-14 max-w-2xl border-t border-line pt-8 text-center">
        <p
          className={`font-mono text-[9px] text-accent ${latinLabel(locale, "tracking-[0.16em]")}`}
        >
          {text.team.ctaLabel}
        </p>
        <h3
          className={`mt-3 font-display text-2xl font-semibold leading-tight md:text-3xl ${displayTracking(locale)}`}
        >
          {text.team.ctaTitle}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
          {text.team.ctaBody}
        </p>
        <Link
          href={`/${locale}#contact`}
          className={`btn-amber mt-5 inline-flex h-11 items-center gap-2.5 rounded-full px-5 text-[12px] font-bold ${focusRing}`}
        >
          {text.team.ctaAction}
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </>
  );
}
