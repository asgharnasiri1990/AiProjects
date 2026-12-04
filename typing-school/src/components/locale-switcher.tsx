"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

/** Switches the whole app between English and Persian, then re-renders. */
export function LocaleSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  }

  return (
    <button
      type="button"
      onClick={() => switchTo(locale === "fa" ? "en" : "fa")}
      disabled={pending}
      className="rounded-md border border-line-strong px-2.5 py-1.5 text-[12px] font-medium text-body transition-colors hover:border-teal hover:text-teal-dark disabled:opacity-60"
      aria-label={label}
    >
      {label}
    </button>
  );
}
