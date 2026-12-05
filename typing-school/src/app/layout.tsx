import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: {
    default: "typing-school — آموزش تایپ ده‌انگشتی",
    template: "%s · typing-school",
  },
  description:
    "دورهٔ تایپ ده‌انگشتی فارسی و انگلیسی؛ هر درس دو حرف تازه، تمرین با واژه‌های واقعی و نمایش انگشت درست روی صفحه‌کلید.",
  applicationName: "typing-school",
  openGraph: {
    title: "typing-school — آموزش تایپ ده‌انگشتی",
    description: "درس‌های کوتاه، هر بار دو حرف. بدون ثبت‌نام؛ پیشرفت در همین مرورگر می‌ماند.",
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
    <html lang="fa" dir="rtl">
      <head>
        {/* Fonts are loaded from a CDN while the app is front-end only.
            TODO before launch: self-host Vazirmatn and JetBrains Mono. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <SiteHeader locale={locale} t={t} />
        <main className="flex-1">{children}</main>
        <SiteFooter t={t} />
      </body>
    </html>
  );
}
