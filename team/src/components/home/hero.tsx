import Link from "next/link";
import { EditorPanel } from "@/components/home/editor-panel";
import { copy } from "@/content/copy";
import type { Locale } from "@/lib/i18n";
import { focusRing, shell } from "@/lib/styles";

const styles = {
  hero: "arta-hero",
  bg: "arta-bg",
  watermark: "arta-watermark",
  grid: "arta-grid",
  pill: "arta-pill",
  title: "arta-title",
  amber: "arta-amber",
  line: "arta-line",
  lede: "arta-lede",
  actions: "arta-actions",
  primary: "arta-primary",
  ghost: "arta-ghost",
  stats: "arta-stats",
  stat: "arta-stat",
  visual: "arta-visual",
  foot: "arta-foot",
  scroll: "arta-scroll",
  open: "arta-open",
};

export function Hero({ locale }: { locale: Locale }) {
  const text = copy[locale];

  return (
    <section className={styles.hero}>
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.watermark} aria-hidden="true">
        ARTA
      </div>

      <div className={`${shell} ${styles.grid}`}>
        <div>
          <p className={styles.pill} data-rise="1">
            <i />
            {text.hero.eyebrow}
          </p>

          <h1 className={styles.title} data-rise="2">
            <span className={styles.line}>{text.hero.titleTop}</span>
            <span className={`${styles.line} ${styles.amber}`}>
              {text.hero.titleBottom}
            </span>
          </h1>

          <p className={styles.lede} data-rise="3">
            {text.hero.lede}
          </p>

          <div className={styles.actions} data-rise="3">
            <Link
              href={`/${locale}#contact`}
              className={`${styles.primary} ${focusRing}`}
            >
              {text.hero.ctaStart}
              <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href={`/${locale}#team`}
              className={`${styles.ghost} ${focusRing}`}
            >
              {text.hero.ctaMeet}
            </Link>
          </div>

          <div className={styles.stats} data-rise="4">
            {text.stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.visual}>
          <EditorPanel />
        </div>
      </div>

      <div className={`${shell} ${styles.foot} font-mono text-[10px] uppercase tracking-[0.14em]`}>
        <span className={styles.scroll}>Scroll to explore</span>
        <span>Web · Stores · Menus · Bots</span>
        <span className={styles.open}>
          <i /> Open for new projects
        </span>
      </div>
    </section>
  );
}
