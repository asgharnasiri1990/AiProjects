import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: {
    default: "typing-school — learn touch typing, one lesson at a time",
    template: "%s · typing-school",
  },
  description:
    "A touch-typing course in English and Persian. Learn two keys per lesson, drill real words, and watch your speed and accuracy grow.",
  applicationName: "typing-school",
  openGraph: {
    title: "typing-school — learn touch typing",
    description: "Short lessons, two keys at a time. Free, no signup, progress saved locally.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#009688",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const t = getDict(locale);

  return (
    <html lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}>
      <head>
        {/* Fonts are loaded from a CDN while the app is front-end only.
            TODO before launch: self-host Inter, JetBrains Mono and Vazirmatn. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        {locale === "fa" && (
          <link
            rel="stylesheet"
            href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
          />
        )}
      </head>
      <body className="flex min-h-screen flex-col">
        <SiteHeader locale={locale} t={t} />
        <main className="flex-1">{children}</main>
        <SiteFooter t={t} />
      </body>
    </html>
  );
}
