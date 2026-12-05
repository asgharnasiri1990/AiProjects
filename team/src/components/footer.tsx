import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { PlaceholderSocials } from "@/components/placeholder-socials";
import { copy } from "@/content/copy";
import { team } from "@/content/team";
import { localeNumber, type Locale } from "@/lib/i18n";
import { focusRing, shell } from "@/lib/styles";

export function SiteFooter({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const year = localeNumber(new Date().getFullYear(), locale);
  const pages = [
    { href: `/${locale}#services`, label: text.nav.services },
    { href: `/${locale}#work`, label: text.nav.work },
    { href: `/${locale}#team`, label: text.nav.team },
    { href: `/${locale}#contact`, label: text.nav.contact },
  ];
  const services = text.services.items.slice(0, 4);

  return (
    <footer
      id="contact-info"
      className="relative scroll-mt-24 overflow-hidden border-t border-line/60 bg-[#0a0a0a]"
    >
      <div className={`${shell} grid gap-10 pb-0 pt-12 md:pb-8 md:pt-14 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1.1fr]`}>
        <div className="flex flex-col items-start">
          <Link
            href={`/${locale}`}
            aria-label={team.name[locale]}
            className={`flex items-center gap-2.5 ${focusRing}`}
          >
            <BrandMark size={28} />
            <span>
              <span className="block font-display text-xl font-semibold leading-none">
                {team.name[locale]}
              </span>
              <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
                {locale === "fa" ? "ARTA CODE" : "WEB TEAM"}
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-xs leading-7 text-muted">
            {text.footer.note}
          </p>
          <div className="mt-5">
            <PlaceholderSocials
              label={
                locale === "fa"
                  ? "شبکه‌های اجتماعی — به‌زودی"
                  : "Social links — coming soon"
              }
            />
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            {text.nav.services}
          </h2>
          <ul className="space-y-2.5">
            {services.map((service) => (
              <li key={service.title}>
                <Link
                  href={`/${locale}#services`}
                  className={`text-xs text-muted transition-colors hover:text-ink ${focusRing}`}
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            {text.footer.pages}
          </h2>
          <ul className="space-y-2.5">
            {pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className={`text-xs text-muted transition-colors hover:text-ink ${focusRing}`}
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            {text.footer.contact}
          </h2>
          <div>
            {text.footer.contactRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 border-b border-line/50 py-2 text-[11.5px]"
              >
                <span className="text-muted">{row.label}</span>
                <b className="font-normal text-muted">{row.value}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden md:min-h-[370px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-6 h-[230px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] md:bottom-10 md:h-[340px]"
        >
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_center,rgba(240,162,76,0.10),transparent_68%)]" />
          <Image
            src="/images/hands-left-amber.png"
            alt=""
            width={1146}
            height={584}
            className="absolute bottom-0 left-[1%] w-[58%] max-w-[600px] opacity-90 drop-shadow-[0_0_22px_rgba(240,162,76,0.18)] md:w-[50%]"
          />
          <Image
            src="/images/hands-right-amber.png"
            alt=""
            width={865}
            height={499}
            className="absolute bottom-1 right-[1%] w-[58%] max-w-[600px] opacity-90 drop-shadow-[0_0_22px_rgba(240,162,76,0.18)] md:bottom-2 md:w-[50%]"
          />
        </div>

        <p className="relative z-10 mb-9 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          © {year} <span className="text-accent">/</span> {team.name[locale]}{" "}
          <span className="text-accent">/</span>{" "}
          {locale === "fa" ? "ساخته‌شده در اردبیل" : "Made in Ardabil"}
        </p>
        <span
          aria-hidden="true"
          className="relative z-[5] block select-none text-center font-display text-[clamp(4rem,21vw,8rem)] font-thin leading-[0.72] tracking-[-0.055em] text-[#5a3418] md:text-[clamp(5.4rem,17.4vw,16.8rem)]"
        >
          ARTA CODE
        </span>
      </div>
    </footer>
  );
}
