import type { Metadata } from "next";
import Image from "next/image";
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
    <div className="mx-auto max-w-6xl px-5 py-12">
      {/* Course hero, in the reference site's shape: copy + illustration. */}
      <section className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
            آموزش تایپ ده‌انگشتی
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.15] sm:text-5xl">
            {isFa ? "آموزش تایپ فارسی" : "آموزش تایپ ده‌انگشتی انگلیسی"}
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-8 text-body">
            {isFa ? t.courseFaLong : t.courseEnLong}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Link
              href={`/lessons/${isFa ? "fa-1" : "lesson-1"}`}
              className="rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
            >
              شروع از درس یک
            </Link>
            <Link
              href={isFa ? "/courses/en" : "/courses/fa"}
              className="rounded-md border border-line-strong px-5 py-2.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
            >
              {isFa ? "دورهٔ انگلیسی" : "دورهٔ فارسی"}
            </Link>
          </div>

          <p className="mt-4 text-xs text-muted">
            {num(course.length, locale)} {t.lessonWord} · رایگان · بدون ثبت‌نام
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-line">
          <Image
            src={isFa ? "/photos/lesson-hands.jpg" : "/photos/hero.jpg"}
            alt={isFa ? "دست‌ها روی صفحه‌کلید فارسی" : "Hands typing on a keyboard"}
            width={1920}
            height={1200}
            priority
            sizes="(min-width: 1024px) 480px, 100vw"
            className="h-[240px] w-full object-cover sm:h-[300px]"
          />
        </div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-semibold">درس‌های دوره</h2>
          <p className="text-sm text-muted">هر درسی را که خواستی انتخاب کن؛ لازم نیست از اول شروع کنی.</p>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {course.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
