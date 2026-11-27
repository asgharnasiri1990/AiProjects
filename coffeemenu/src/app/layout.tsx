import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { CartBar } from "@/components/cart-bar";

export const metadata: Metadata = {
  title: "coffeMenu — منوی کافه",
  description:
    "منوی کافه‌منو: قهوه، چای، آبمیوه، اسموتی، دسر و صبحانه — با قیمت‌های به‌روز به تومان.",
  applicationName: "coffeMenu",
  openGraph: {
    title: "coffeMenu — منوی کافه",
    description: "قهوه، چای، دسر و صبحانه؛ منوی کامل کافه‌منو.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#14100e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {/* Fonts are loaded from a CDN while the app is front-end only.
            TODO before launch: self-host Vazirmatn + Playfair in /public/fonts. */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <CartProvider>
          {children}
          <CartBar />
        </CartProvider>
      </body>
    </html>
  );
}
