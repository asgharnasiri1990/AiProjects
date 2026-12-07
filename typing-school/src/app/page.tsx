import Image from "next/image";
import Link from "next/link";
import { KeyboardPreview } from "@/components/virtual-keyboard";
import { KEY_ROWS_FA } from "@/data/keyboard-fa";
import { LESSONS } from "@/data/lessons";
import { LESSONS_FA } from "@/data/lessons-fa";
import { getLocale } from "@/lib/locale";
import { getDict, num } from "@/lib/i18n";

export default async function HomePage() {
  const locale = await getLocale();
  const t = getDict(locale);
  const isFa = locale === "fa";
  const startHref = isFa ? "/lessons/fa-1" : "/lessons/lesson-1";

  return (
    <>
      {/* Hero ---------------------------------------------------------------- */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
              {t.homeEyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.15] sm:text-5xl">{t.homeTitle}</h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed">{t.homeIntro}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={startHref}
                className="rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
              >
                {t.homeCtaStart}
              </Link>
              <Link
                href="/speed-test"
                className="rounded-md border border-line-strong px-5 py-2.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
              >
                {t.homeCtaTest}
              </Link>
            </div>

            <p className="mt-4 text-xs text-muted">{t.homeMeta}</p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-xl border border-line">
              <Image
                src="/photos/hero.jpg"
                alt="Hands typing on a desktop keyboard"
                width={1920}
                height={1280}
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="h-[280px] w-full object-cover sm:h-[340px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it works -------------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl font-semibold">{t.homeHowTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Feature title={t.homeF1Title} body={t.homeF1Body} icon="2" />
          <Feature title={t.homeF2Title} body={t.homeF2Body} icon="ab" />
          <Feature title={t.homeF3Title} body={t.homeF3Body} icon="⌨" />
        </div>
      </section>

      {/* Courses ------------------------------------------------------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">{t.coursesTitle}</h2>
              <p className="mt-1 text-sm">{t.coursesSub}</p>
            </div>
            <Link href="/lessons" className="text-sm font-medium text-teal-dark hover:underline">
              {t.homeAllLessons}
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <CourseCard
              href="/lessons/fa-1"
              title={t.lessonsFaTitle}
              desc={t.courseFaDesc}
              meta={`${num(LESSONS_FA.length, locale)} ${t.lessonWord}`}
              cta={t.courseStart}
            />
            <CourseCard
              href="/lessons/lesson-1"
              title={t.lessonsEnTitle}
              desc={t.courseEnDesc}
              meta={`${num(LESSONS.length, locale)} ${t.lessonWord}`}
              cta={t.courseStart}
            />
          </div>
        </div>
      </section>

      {/* Keyboard explainer -------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-2xl font-semibold">{t.homeKeysTitle}</h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed">{t.homeKeysBody}</p>
            <ul className="mt-5 space-y-2 text-sm">
              <li>{t.homeKeysL1}</li>
              <li>{t.homeKeysL2}</li>
              <li>{t.homeKeysL3}</li>
            </ul>
          </div>

          <KeyboardPreview rows={isFa ? KEY_ROWS_FA : undefined} />
        </div>
      </section>

      {/* Speed test band ----------------------------------------------------- */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold">{t.homeSpeedTitle}</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed">{t.homeSpeedBody}</p>
            <Link
              href="/speed-test"
              className="mt-5 inline-block rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
            >
              {t.homeSpeedCta}
            </Link>
          </div>

          <div className="overflow-hidden rounded-xl border border-line">
            <Image
              src="/photos/speed-test.jpg"
              alt="Hands typing on a laptop beside a clock"
              width={1920}
              height={1282}
              sizes="(min-width: 640px) 420px, 100vw"
              className="h-[200px] w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Feature({ title, body, icon }: { title: string; body: string; icon: string }) {
  return (
    <div className="rounded-xl border border-line bg-white p-5">
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-md bg-teal-soft font-mono text-[11px] font-bold uppercase text-teal-dark"
      >
        {icon}
      </span>
      <h3 className="mt-4 text-[15px] font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed">{body}</p>
    </div>
  );
}

function CourseCard({
  href,
  title,
  desc,
  meta,
  cta,
}: {
  href: string;
  title: string;
  desc: string;
  meta: string;
  cta: string;
}) {
  return (
    <div className="flex flex-col rounded-xl border border-line bg-white p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="text-xs text-muted">{meta}</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed">{desc}</p>
      <Link
        href={href}
        className="mt-5 inline-block self-start rounded-md bg-teal px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
      >
        {cta}
      </Link>
    </div>
  );
}
