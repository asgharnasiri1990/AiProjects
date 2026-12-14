import Link from "next/link";
import type { DictKey } from "@/lib/i18n";

export function SiteFooter({ t }: { t: Record<DictKey, string> }) {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <p className="text-[15px] font-semibold text-ink">{t.brand}</p>
          <p className="mt-2 text-sm leading-relaxed">{t.footerBlurb}</p>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-1 text-sm">
          <Link className="py-1 hover:text-teal-dark" href="/lessons">
            {t.navLessons}
          </Link>
          <Link className="py-1 hover:text-teal-dark" href="/practice">
            {t.navPractice}
          </Link>
          <Link className="py-1 hover:text-teal-dark" href="/speed-test">
            {t.navSpeed}
          </Link>
          <Link className="py-1 hover:text-teal-dark" href="/progress">
            {t.navProgress}
          </Link>
          <Link className="py-1 hover:text-teal-dark" href="/docs">
            پایگاه دانش
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-muted">{t.footerNote}</p>
      </div>
    </footer>
  );
}
