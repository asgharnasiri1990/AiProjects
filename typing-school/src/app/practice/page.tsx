import type { Metadata } from "next";
import { PracticeClient } from "@/components/practice-client";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Practice",
  description: "Type any text you like and get the same live speed and accuracy readout as a lesson.",
};

export default async function PracticePage() {
  const locale = await getLocale();
  const t = getDict(locale);

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
        {t.practiceEyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{t.practiceTitle}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{t.practiceIntro}</p>

      <div className="mt-8">
        <PracticeClient locale={locale} t={t} />
      </div>
    </div>
  );
}
