import type { Metadata } from "next";
import { ProgressClient } from "@/components/progress-client";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Progress",
  description: "Your local lesson results, best speeds and accuracy.",
};

export default async function ProgressPage() {
  const locale = await getLocale();
  const t = getDict(locale);

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
        {t.progressEyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{t.progressTitle}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{t.progressIntro}</p>

      <ProgressClient locale={locale} t={t} />
    </div>
  );
}
