import Image from "next/image";
import Link from "next/link";
import { KeyboardPreview } from "@/components/virtual-keyboard";
import { LessonCard } from "@/components/lesson-card";
import { LESSONS } from "@/data/lessons";

export default function HomePage() {
  return (
    <>
      {/* Hero ---------------------------------------------------------------- */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">
              Touch typing, taught properly
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.1] sm:text-5xl">
              Stop looking at your keyboard.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed">
              Twenty-five short lessons teach the whole keyboard two keys at a time. Each drill uses
              real words, the on-screen keyboard shows which finger to use, and your speed and
              accuracy update as you type.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/lessons/lesson-1"
                className="rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
              >
                Start lesson 1
              </Link>
              <Link
                href="/speed-test"
                className="rounded-md border border-line-strong px-5 py-2.5 text-sm text-ink transition-colors hover:border-teal hover:text-teal-dark"
              >
                Take the speed test
              </Link>
            </div>

            <p className="mt-4 text-xs text-muted">
              No signup · progress saved in this browser · about five minutes a lesson
            </p>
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
        <h2 className="text-2xl font-semibold">How the course works</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Feature
            title="Two keys at a time"
            body="Every lesson adds one finger pair. You never meet the whole keyboard at once, so each reach gets a chance to become automatic."
            icon="pair"
          />
          <Feature
            title="Real words, from lesson one"
            body="Drills are built only from keys you have already learned, so early practice still reads like language instead of random letters."
            icon="words"
          />
          <Feature
            title="The finger is shown"
            body="The keyboard lights the next key and colours it by finger. Look at the screen, not your hands — that is the habit the course builds."
            icon="finger"
          />
        </div>
      </section>

      {/* First lessons ------------------------------------------------------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Start at the home row</h2>
              <p className="mt-1 text-sm">The first six lessons, in order.</p>
            </div>
            <Link href="/lessons" className="text-sm font-medium text-teal-dark hover:underline">
              All {LESSONS.length} lessons →
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LESSONS.slice(0, 6).map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        </div>
      </section>

      {/* Keyboard explainer -------------------------------------------------- */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-2xl font-semibold">Every key belongs to a finger</h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed">
              The colours on the keyboard are the eight fingers. When a lesson asks for a key, the
              matching finger lights up, and both Shift keys are pointed out for capitals — one
              Shift, always the opposite hand.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li>Home row: <code className="font-mono text-ink">a s d f</code> and <code className="font-mono text-ink">j k l ;</code></li>
              <li>Thumbs rest on the space bar and do nothing else</li>
              <li>Eyes stay on the stream, never on the keys</li>
            </ul>
          </div>

          <KeyboardPreview />
        </div>
      </section>

      {/* Speed test band ----------------------------------------------------- */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold">Measure where you are</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed">
              A sixty-second run over common English words. No lessons, no hints — just your words
              per minute, your accuracy, and a number to beat next week.
            </p>
            <Link
              href="/speed-test"
              className="mt-5 inline-block rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-dark"
            >
              Start the 60-second test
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
        {icon === "pair" ? "2" : icon === "words" ? "ab" : "⌨"}
      </span>
      <h3 className="mt-4 text-[15px] font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed">{body}</p>
    </div>
  );
}
