import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { Portrait } from "@/components/portrait";
import type { Member } from "@/content/team";
import { copy } from "@/content/copy";
import { localeNumber, type Locale } from "@/lib/i18n";
import { displayTracking, focusRing } from "@/lib/styles";

export function MemberCard({
  member,
  index,
  locale,
}: {
  member: Member;
  index: number;
  locale: Locale;
}) {
  const text = copy[locale];
  const number = localeNumber(String(index + 1).padStart(2, "0"), locale);
  const profileHref = `/${locale}/team/${member.slug}`;

  return (
    <article className="group relative flex flex-col bg-canvas p-5 transition-colors duration-300 hover:bg-surface md:p-6">
      {/* Full-card link; the portfolio link below sits above it. */}
      <Link
        href={profileHref}
        aria-label={`${member.name[locale]} — ${member.role[locale]}`}
        className={`absolute inset-0 z-10 rounded-sm ${focusRing}`}
      />

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] tracking-[0.16em] text-muted">
          {number}
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
          <ArrowRight size={14} className="rtl:-scale-x-100" />
        </span>
      </div>

      <div className="mt-5">
        <Portrait member={member} locale={locale} className="aspect-[5/4]" />
      </div>

      <h3
        className={`mt-5 font-display text-xl font-semibold leading-tight ${displayTracking(locale)}`}
      >
        {member.name[locale]}
      </h3>
      <p className="mt-1 text-[13px] text-muted">{member.role[locale]}</p>

      <p className="mt-4 text-[12px] leading-6 text-muted">
        {member.expertise.map((item) => item[locale]).join(" · ")}
      </p>

      <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-4">
        <span className="inline-flex items-center gap-2 text-[11px] font-medium">
          {text.team.profile}
          <ArrowRight
            size={12}
            className="text-muted transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
          />
        </span>

        <a
          href={member.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          title={text.openNewTab}
          className={`relative z-20 inline-flex items-center gap-1 text-[11px] font-medium text-accent hover:underline hover:underline-offset-4 ${focusRing}`}
        >
          {text.team.portfolio}
          <ArrowUpRight size={12} />
        </a>
      </div>
    </article>
  );
}
