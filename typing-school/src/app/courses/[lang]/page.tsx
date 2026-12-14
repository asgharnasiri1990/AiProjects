import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonCard } from "@/components/lesson-card";
import { LESSONS } from "@/data/lessons";
import { LESSONS_FA } from "@/data/lessons-fa";
import { getLocale } from "@/lib/locale";
import { getDict, num } from "@/lib/i18n";

type Lang = "fa" | "en";

function isLang(value: string): value is Lang {
  return value === "fa" || value === "en";
}

export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return { title: "دوره پیدا نشد" };
  return lang === "fa"
    ? {
        title: "آموزش تایپ فارسی",
        description: "فهرست بیست درس دورهٔ تایپ ده‌انگشتی فارسی؛ درس را خودت انتخاب کن.",
      }
    : {
        title: "آموزش تایپ ده‌انگشتی انگلیسی",
        description: "فهرست بیست‌وپنج درس دورهٔ تایپ ده‌انگشتی انگلیسی؛ درس را خودت انتخاب کن.",
      };
}

export default async function CoursePage({ params }: PageProps<"/courses/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const locale = await getLocale();
  const t = getDict(locale);
  const isFa = lang === "fa";
  const course = isFa ? LESSONS_FA : LESSONS;

  return (
    <div className="mx-auto max-w-[1192px] px-5 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">دوره</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
        {isFa ? "آموزش تایپ فارسی" : "آموزش تایپ ده‌انگشتی انگلیسی"}
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">
        {isFa ? t.courseFaDesc : t.courseEnDesc} هر درس را که خواستی انتخاب کن؛ لازم نیست از درس
        اول شروع کنی. بالای هر کارت، ستاره‌های بهترین نتیجه‌ات دیده می‌شود.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
        <Link
          href={`/lessons/${isFa ? "fa-1" : "lesson-1"}`}
          className="rounded-md bg-teal px-4 py-2 font-medium text-white transition-colors hover:bg-teal-dark"
        >
          شروع از درس یک
        </Link>
        <Link
          href={isFa ? "/courses/en" : "/courses/fa"}
          className="rounded-md border border-line-strong px-4 py-2 text-ink transition-colors hover:border-teal hover:text-teal-dark"
        >
          {isFa ? "دورهٔ انگلیسی" : "دورهٔ فارسی"}
        </Link>
        <span className="text-muted">
          {num(course.length, locale)} {t.lessonWord}
        </span>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {course.map((lesson) => (
          <LessonCard key={lesson.id} lesson={lesson} locale={locale} />
        ))}
      </div>
    </div>
  );
}
