import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "typing-school — learn touch typing, one lesson at a time",
    template: "%s · typing-school",
  },
  description:
    "A twenty-five lesson English touch-typing course. Learn two keys per lesson, drill real words, and watch your speed and accuracy grow.",
  applicationName: "typing-school",
  openGraph: {
    title: "typing-school — learn touch typing",
    description: "Twenty-five lessons, two keys at a time. Free, no signup, progress saved locally.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#009688",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* Fonts are loaded from a CDN while the app is front-end only.
            TODO before launch: self-host Inter + JetBrains Mono in /public/fonts. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
