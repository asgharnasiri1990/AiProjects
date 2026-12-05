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
    <header className="sticky top-0 z-50 border-b border-line/60 bg-canvas/80 backdrop-blur-xl">
      <div
        className={`${shell} flex h-[74px] items-center justify-between gap-3 md:h-[86px]`}
      >
        <Link
          href={`/${locale}`}
          aria-label={`${team.name[locale]} — ${text.hero.eyebrow}`}
          className={`flex shrink-0 items-center gap-2.5 ${focusRing}`}
        >
          <BrandMark size={30} className="drop-shadow-[0_0_12px_rgba(240,162,76,0.35)]" />
          <span>
            <span className="block font-display text-[1.25rem] font-semibold leading-none">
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
              className={`text-[13px] text-muted transition-colors hover:text-ink ${focusRing}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} label={text.languageLabel} />
          <Link
            href={cta}
            className={`btn-amber hidden h-10 items-center gap-2 rounded-full px-4 text-[12px] font-medium lg:inline-flex ${focusRing}`}
          >
            {text.hero.ctaStart}
            <ArrowRight size={14} className="rtl:-scale-x-100" />
          </Link>
          <MobileMenu
            items={nav}
            cta={{ href: cta, label: text.hero.ctaStart }}
            labels={{ menu: text.menu, close: text.closeMenu }}
          />
        </div>
      </div>
    </header>
  );
}
