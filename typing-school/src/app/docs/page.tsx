import type { Metadata } from "next";
import Link from "next/link";
import { DOCS } from "@/data/docs";
import { getLocale } from "@/lib/locale";
import { getDict, num } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "پایگاه دانش",
  description: "مقاله‌های کوتاه دربارهٔ یادگیری تایپ: شروع، وضعیت نشستن، صفحه‌کلید فارسی، سرعت و عادت روزانه.",
};

export default async function DocsPage() {
  const locale = await getLocale();
  const t = getDict(locale);

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">پایگاه دانش</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">راهنمای تایپ</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">
        هر چیزی که بیرون از تمرین لازم داری بدانی: از کجا شروع کنی، چطور بنشینی، صفحه‌کلید فارسی چه
        نکته‌هایی دارد و چطور سرعت و دقت را با هم بالا ببری.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {DOCS.map((doc) => (
          <Link
            key={doc.slug}
            href={`/docs/${doc.slug}`}
            className="group flex flex-col rounded-xl border border-line bg-white p-5 transition-colors hover:border-teal/60 hover:bg-surface"
          >
            <span className="text-[15px] font-semibold text-ink transition-colors group-hover:text-teal-dark">
              {doc.title}
            </span>
            <span className="mt-2 text-[13px] leading-relaxed text-body">{doc.excerpt}</span>
            <span className="mt-auto pt-4 text-[11px] text-muted">
              {num(doc.minutes, locale)} {t.docMinutes}
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-10 rounded-xl border border-line bg-surface p-4 text-sm leading-relaxed">
        {t.docsCta}
        <Link href="/lessons" className="ms-1 font-medium text-teal-dark hover:underline">
          {t.lessonsFaTitle}
        </Link>
        {" · "}
        <Link href="/lessons/lesson-1" className="font-medium text-teal-dark hover:underline">
          {t.lessonsEnTitle}
        </Link>
      </p>
    </div>
  );
}
