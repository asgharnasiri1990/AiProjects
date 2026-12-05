import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { BrandMark } from "@/components/brand-mark";

export const metadata: Metadata = {
  title: "404 — Page not found",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className="antialiased">
      <body className="flex min-h-dvh items-center justify-center bg-canvas font-sans text-ink">
        <div className="w-full max-w-xl px-6 py-16">
          <BrandMark size={44} />
          <p className="mt-6 font-mono text-[10px] tracking-[0.18em] text-muted">
            404
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em]">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-7 text-muted">
            The address may have changed, or the page may have been removed.
          </p>
          <Link
            href="/en"
            className="mt-6 inline-flex h-10 items-center rounded-full bg-accent px-5 text-[12px] font-medium text-on-accent"
          >
            Back to home
          </Link>

          <div dir="rtl" lang="fa" className="mt-10 border-t border-line pt-6">
            <h2 className="text-lg font-semibold">این صفحه پیدا نشد</h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              ممکن است نشانی تغییر کرده باشد یا صفحه حذف شده باشد.
            </p>
            <Link
              href="/fa"
              className="mt-4 inline-block text-sm underline underline-offset-4"
            >
              بازگشت به خانه
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
