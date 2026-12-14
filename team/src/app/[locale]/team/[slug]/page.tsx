import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "@/components/eyebrow";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "@/components/icons";
import { Portrait } from "@/components/portrait";
import { Reveal } from "@/components/reveal";
import { copy } from "@/content/copy";
import {
  getMember,
  getNextMember,
  members,
  team,
} from "@/content/team";
import { isLocale, localeNumber } from "@/lib/i18n";
import {
  displayTracking,
  focusRing,
  latinLabel,
  shell,
} from "@/lib/styles";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/team/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const member = getMember(slug);
  if (!member) return {};

  return {
    title: member.name[locale],
    description: member.tagline[locale],
    alternates: {
      canonical: `/${locale}/team/${member.slug}`,
      languages: {
        fa: `/fa/team/${member.slug}`,
        en: `/en/team/${member.slug}`,
      },
    },
    openGraph: {
      title: `${member.name[locale]} — ${team.name[locale]}`,
      description: member.tagline[locale],
      type: "profile",
      url: `/${locale}/team/${member.slug}`,
    },
  };
}

export default async function MemberPage({
  params,
}: PageProps<"/[locale]/team/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const member = getMember(slug);
  if (!member) notFound();

  const index = members.findIndex((item) => item.slug === member.slug);
  const number = localeNumber(String(index + 1).padStart(2, "0"), locale);
  const next = getNextMember(member.slug);
  const nextIndex = members.findIndex((item) => item.slug === next.slug);
  const nextNumber = localeNumber(
    String(nextIndex + 1).padStart(2, "0"),
    locale,
  );
  const text = copy[locale];
  const telegram = member.socials.find((social) => social.label === "Telegram");
  const labels: { label: string; value: string }[] = [
    { label: text.profile.role, value: member.role[locale] },
    { label: text.profile.focus, value: member.expertise[0][locale] },
    { label: text.profile.location, value: member.location[locale] },
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid-backdrop"
        />

        <div className={`${shell} relative pb-14 pt-6 md:pb-20`}>
          <Link
            href={`/${locale}#team`}
            className={`inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-ink ${focusRing}`}
          >
            <ArrowLeft size={14} className="rtl:-scale-x-100" />
            {text.profile.back}
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            <div className="lg:col-span-7" data-rise="2">
              <Eyebrow locale={locale}>
                {number} — {member.role[locale]}
              </Eyebrow>

              <h1
                className={`mt-4 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold ${
                  locale === "fa" ? "leading-[1.12]" : "leading-[0.98]"
                } ${displayTracking(locale)}`}
              >
                {member.name[locale]}
              </h1>

              <p className="mt-4 max-w-xl text-lg leading-8 text-muted md:text-xl">
                {member.tagline[locale]}
              </p>

              <dl className="mt-8 grid max-w-xl grid-cols-3 gap-px border border-line bg-line">
                {labels.map((item) => (
                  <div key={item.label} className="bg-canvas px-4 py-3.5">
                    <dt
                      className={`font-mono text-[9px] text-muted ${latinLabel(
                        locale,
                        "tracking-[0.14em]",
                      )}`}
                    >
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[13px] font-medium">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={member.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={text.openNewTab}
                  className={`btn-amber inline-flex h-11 items-center gap-3 rounded-full px-5 text-[13px] font-medium ${focusRing}`}
                >
                  {text.profile.portfolioCta}
                  <ArrowUpRight size={15} />
                </a>
                {telegram ? (
                  <a
                    href={telegram.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={text.openNewTab}
                    className={`inline-flex h-11 items-center gap-3 rounded-full border border-line-strong px-5 text-[13px] font-medium text-ink transition-colors hover:border-accent ${focusRing}`}
                  >
                    {text.profile.contactCta}
                    <ArrowUpRight size={14} />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-5" data-rise="3">
              <Portrait
                member={member}
                locale={locale}
                size="hero"
                className="aspect-square"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`${shell} py-16 md:py-24`}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow locale={locale}>{text.profile.about}</Eyebrow>
              <p className="mt-5 text-[15px] leading-8 text-muted">
                {member.bio[locale]}
              </p>

              <div className="mt-10">
                <Eyebrow locale={locale}>{text.profile.links}</Eyebrow>
                <ul className="mt-4 space-y-1">
                  <li>
                    <a
                      href={member.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={text.openNewTab}
                      className={`group flex items-center justify-between gap-4 border-b border-line py-3 text-sm font-medium transition-colors hover:text-accent ${focusRing}`}
                    >
                      {text.profile.portfolioCta}
                      <ArrowUpRight
                        size={15}
                        className="text-muted transition-colors group-hover:text-accent"
                      />
                    </a>
                  </li>
                  {member.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={text.openNewTab}
                        className={`group flex items-center justify-between gap-4 border-b border-line py-3 text-sm text-muted transition-colors hover:text-ink ${focusRing}`}
                      >
                        {social.label}
                        <ArrowUpRight
                          size={15}
                          className="transition-colors group-hover:text-accent"
                        />
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={team.contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={text.openNewTab}
                      className={`group flex items-center justify-between gap-4 border-b border-line py-3 text-sm text-muted transition-colors hover:text-ink ${focusRing}`}
                    >
                      {text.profile.contactCta}
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[10px]">
                          {team.contact.display}
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="transition-colors group-hover:text-accent"
                        />
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow locale={locale}>{text.profile.expertise}</Eyebrow>
              <div className="mt-5 grid gap-px border border-line bg-line sm:grid-cols-3">
                {member.strengths.map((strength, strengthIndex) => (
                  <div
                    key={strength.title.en}
                    className="bg-canvas p-5"
                  >
                    <span className="font-mono text-[10px] text-muted">
                      {localeNumber(
                        String(strengthIndex + 1).padStart(2, "0"),
                        locale,
                      )}
                    </span>
                    <h2 className="mt-4 font-display text-lg font-semibold leading-snug">
                      {strength.title[locale]}
                    </h2>
                    <p className="mt-2 text-[12px] leading-6 text-muted">
                      {strength.body[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80}>
              <Eyebrow locale={locale} className="mt-10">
                {text.profile.stack}
              </Eyebrow>
              <ul className="mt-4 flex flex-wrap gap-2">
                {member.stack.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <Link
          href={`/${locale}/team/${next.slug}`}
          className={`group block ${focusRing}`}
        >
          <div
            className={`${shell} flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-14`}
          >
            <div>
              <p
                className={`font-mono text-[10px] text-muted ${latinLabel(locale)}`}
              >
                {text.profile.next} — {nextNumber}
              </p>
              <p className="mt-2 font-display text-3xl font-semibold transition-colors group-hover:text-accent md:text-5xl">
                {next.name[locale]}
              </p>
              <p className="mt-1 text-sm text-muted">{next.role[locale]}</p>
            </div>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
              <ArrowRight size={18} className="rtl:-scale-x-100" />
            </span>
          </div>
        </Link>
      </section>
    </>
  );
}
