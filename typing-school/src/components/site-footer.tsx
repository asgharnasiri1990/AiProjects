import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <p className="text-[15px] font-semibold text-ink">
            typing<span className="text-teal">-</span>school
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            A twenty-five lesson touch-typing course. Learn the keys two at a time, keep your eyes
            on the screen, and let accuracy come before speed.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-1 text-sm">
          <Link className="py-1 hover:text-teal-dark" href="/lessons">
            Lessons
          </Link>
          <Link className="py-1 hover:text-teal-dark" href="/practice">
            Practice
          </Link>
          <Link className="py-1 hover:text-teal-dark" href="/speed-test">
            Speed test
          </Link>
          <Link className="py-1 hover:text-teal-dark" href="/progress">
            Progress
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-muted">
          Progress is saved in this browser only. Photographs are CC-licensed placeholders, not the
          site&apos;s own.
        </p>
      </div>
    </footer>
  );
}
