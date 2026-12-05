import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/jetbrains-mono";
import "../globals.css";
import "../arta.css";
import { SiteFooter } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { copy } from "@/content/copy";
import { team } from "@/content/team";
import { isLocale, localeDir, locales } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const text = copy[locale];
  const base = getSiteUrl();

  return {
    metadataBase: new URL(base),
    title: {
      default: text.metaTitle,
      template: `%s — ${team.name[locale]}`,
    },
    description: text.metaDescription,
    applicationName: team.name[locale],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fa: "/fa",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      siteName: team.name[locale],
      title: text.metaTitle,
      description: text.metaDescription,
      locale: locale === "fa" ? "fa_IR" : "en_US",
      url: `${base}/${locale}`,
    },
    twitter: {
      card: "summary_large_image",
      title: text.metaTitle,
      description: text.metaDescription,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const text = copy[locale];

  return (
    <html lang={locale} dir={localeDir(locale)} className="antialiased">
      <body className="min-h-dvh bg-canvas font-sans text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:text-[12px] focus:font-medium focus:text-on-accent"
        >
          {text.skipToContent}
        </a>
        <SiteHeader locale={locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
