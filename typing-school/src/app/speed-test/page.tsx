import type { Metadata } from "next";
import { SpeedTestClient } from "@/components/speed-test-client";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Speed test",
  description: "A sixty-second typing test over common words, with words per minute and accuracy.",
};

export default async function SpeedTestPage() {
  const locale = await getLocale();
  const t = getDict(locale);

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
        {t.testEyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{t.testTitle}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{t.testIntro}</p>

      <div className="mt-8">
        <SpeedTestClient locale={locale} t={t} />
      </div>
    </div>
  );
}
