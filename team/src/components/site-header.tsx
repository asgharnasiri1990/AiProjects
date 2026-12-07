import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ArrowRight } from "@/components/icons";
import { LanguageSwitch } from "@/components/language-switch";
import { MobileMenu } from "@/components/mobile-menu";
import { copy } from "@/content/copy";
import { team } from "@/content/team";
import type { Locale } from "@/lib/i18n";
import { focusRing, shell } from "@/lib/styles";

export function SiteHeader({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const cta = `/${locale}#contact`;
  const nav = [
    { href: `/${locale}#services`, label: text.nav.services },
    { href: `/${locale}#work`, label: text.nav.work },
    { href: `/${locale}#team`, label: text.nav.team },
    { href: `/${locale}#contact`, label: text.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 pt-3 md:pt-4">
      <div className={shell}>
        <div className="relative flex h-[62px] items-center justify-between gap-3 rounded-[22px] border border-line/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_42%),rgba(13,13,13,0.56)] px-3 shadow-[0_18px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08),0_0_40px_rgba(240,162,76,0.06)] backdrop-blur-2xl md:h-[72px] md:px-5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
          />

          <Link
            href={`/${locale}`}
            aria-label={`${team.name[locale]} — ${text.hero.eyebrow}`}
            className={`flex shrink-0 items-center gap-2.5 ${focusRing}`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line/70 bg-white/[0.03]">
              <BrandMark
                size={23}
                className="drop-shadow-[0_0_12px_rgba(240,162,76,0.35)]"
              />
            </span>
            <span>
              <span className="block font-display text-[1.2rem] font-semibold leading-none">
                {team.name[locale]}
              </span>
              <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
                {locale === "fa" ? "ARTA CODE" : "WEB TEAM"}
              </span>
            </span>
          </Link>

          <nav
            aria-label={locale === "fa" ? "ناوبری اصلی" : "Main navigation"}
            className="hidden items-center gap-7 md:flex"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[12.5px] text-muted transition-colors hover:text-ink ${focusRing}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitch locale={locale} label={text.languageLabel} />
            <Link
              href={cta}
              className={`hidden h-9 items-center gap-2 rounded-full border border-line bg-white/[0.02] px-4 text-[11.5px] text-ink transition-colors hover:border-accent/60 hover:bg-accent/10 lg:inline-flex ${focusRing}`}
            >
              {text.hero.ctaStart}
              <ArrowRight size={13} className="text-accent rtl:-scale-x-100" />
            </Link>
            <MobileMenu
              items={nav}
              cta={{ href: cta, label: text.hero.ctaStart }}
              labels={{ menu: text.menu, close: text.closeMenu }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
