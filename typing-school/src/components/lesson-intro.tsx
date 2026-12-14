import type { Lesson } from "@/data/lessons";
import { num } from "@/lib/i18n";

/**
 * The lesson's article: course + lesson title, what this drill teaches and the
 * target, matching the reference site's intro block above the practice widget.
 * Persian copy is inline because the site is Persian-only.
 */
export function LessonIntro({
  lesson,
  total,
  isFa,
}: {
  lesson: Lesson;
  total: number;
  isFa: boolean;
}) {
  const letters = lesson.newKeys.join("، ");

  return (
    <header className="lesson-intro mb-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
        {isFa ? "آموزش تایپ فارسی" : "آموزش تایپ ده‌انگشتی انگلیسی"}
      </p>

      <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{lesson.title}</h1>

      <p className="mt-3 max-w-2xl text-[15px] leading-8 text-body">
        در این درس {lesson.newKeys.length > 1 ? "حروف" : "حرف"} {letters} را تمرین می‌کنی؛{" "}
        {lesson.focus}. خطوط تمرین فقط از حروفی ساخته شده‌اند که تا اینجا آموخته‌ای، تا هر حرکت چند
        بار تکرار شود.
      </p>

      <p className="mt-3 max-w-2xl text-[15px] leading-8 text-body">
        برای شروع لازم نیست کاری کنی: با اولین ضربه زمان شروع می‌شود. اگر جای دست را گم کردی،
        «نمایش صفحه‌کلید» را بزن تا کلید بعدی روشن شود، و برای دست‌ها راهنمای بالای صفحه را باز کن.
      </p>

      <dl className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
        <div>
          درس {num(lesson.number, "fa")} از {num(total, "fa")}
        </div>
        <div>هدف: {num(lesson.targetWpm, "fa")} کلمه/دقیقه</div>
        <div>دقت: {num(lesson.targetAccuracy, "fa")}٪</div>
      </dl>
    </header>
  );
}
