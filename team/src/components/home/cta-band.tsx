import { copy } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { displayTracking, focusRing, latinLabel, shell } from "@/lib/styles";

export function CtaBand({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-line/60 bg-canvas py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[15%] -top-[30%] h-[70%] bg-[radial-gradient(closest-side,rgba(240,162,76,0.14),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:84px_84px] [mask-image:radial-gradient(ellipse_70%_70%_at_60%_40%,#000_10%,transparent_78%)]"
      />

      <div className={`${shell} relative`}>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
          <div className="max-w-4xl">
            <p
              className={`inline-flex items-center gap-2.5 rounded-full border border-line bg-[rgba(29,21,16,0.72)] px-3.5 py-1.5 text-[11px] text-muted backdrop-blur ${latinLabel(locale)}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_14px_rgba(240,162,76,0.7)]" />
              {text.cta.eyebrow}
            </p>
            <h2
              className={`mt-6 font-display text-[clamp(3.4rem,7.4vw,7.4rem)] font-extrabold leading-[1.02] ${displayTracking(locale)}`}
            >
              {text.cta.titleTop}
              <br />
              <span className="amber-text">{text.cta.titleBottom}</span>
            </h2>
            <p className="mt-5 max-w-[34rem] text-sm leading-8 text-muted">
              {text.cta.lede}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact-info"
                className={`btn-amber inline-flex h-12 items-center gap-3 rounded-full px-6 text-[13px] font-bold ${focusRing}`}
              >
                {text.cta.action}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="mt-4 text-[10px] text-muted">{text.cta.response}</p>
          </div>

          <aside className="flex min-w-[250px] items-end gap-7 border-t border-line/60 pb-2 pt-5">
            {[
              { value: "07", label: text.stats[0].label },
              { value: "06", label: text.stats[2].label },
              { value: "09", label: text.stats[1].label },
            ].map((item) => (
              <div key={item.label}>
                <b className="block font-display text-[2.1rem] font-light leading-none tracking-[-0.03em] text-accent">
                  {item.value}
                </b>
                <span className="mt-1 block whitespace-nowrap text-[9.5px] text-muted">
                  {item.label}
                </span>
              </div>
            ))}
            <span className="ms-auto self-end font-mono text-[8px] tracking-[0.16em] text-muted [writing-mode:vertical-rl]">
              ARDABIL / IRAN
            </span>
          </aside>
        </div>
      </div>
    </section>
  );
}
