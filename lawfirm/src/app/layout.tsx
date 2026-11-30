import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/auth-modal";
import { ChatWidget } from "@/components/chat-widget";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LanguageProvider } from "@/lib/lang";

export const metadata: Metadata = {
  title: {
    default: "دفتر وکلای حق‌ستان | وکالت تخصصی در تهران",
    template: "%s | دفتر وکلای حق‌ستان",
  },
  description:
    "دفتر وکلای حق‌ستان؛ دعاوی حقوقی، کیفری و تجاری با تیمی از وکلای پایه یک دادگستری. مشاوره، رزرو نوبت آنلاین و پیگیری پرونده.",
  applicationName: "Haghsetan Law Office",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {/* CDN fonts keep the build offline-safe; self-host before launch. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <LanguageProvider>
          <AuthProvider>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
            <ChatWidget />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
