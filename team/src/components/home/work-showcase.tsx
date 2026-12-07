"use client";

import Image from "next/image";
import { useEffect, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { copy } from "@/content/copy";
import { getMember, team } from "@/content/team";
import { projects, type Project } from "@/content/work";
import { localeNumber, type Locale } from "@/lib/i18n";
import { displayTracking, focusRing } from "@/lib/styles";

const AUTO_MS = 6500;

export function WorkShowcase({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const project: Project = projects[active];
  const member = project.memberSlug ? getMember(project.memberSlug) : undefined;
  const owner =
    member?.name[locale] ?? project.by?.[locale] ?? team.name[locale];
  const ownerEn = member?.name.en ?? project.by?.en ?? team.name.en;
  const status = project.href
    ? project.slug === "price-compare"
      ? "source"
      : "live"
    : "soon";
  const host = project.href
    ? new URL(project.href).host.replace(/^www\./, "")
    : "pending";
  const actionLabel = project.href
    ? project.slug === "price-compare"
      ? text.work.source
      : text.work.live
    : text.work.soon;
  const total = localeNumber(String(projects.length).padStart(2, "0"), locale);
  const index = localeNumber(String(active + 1).padStart(2, "0"), locale);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % projects.length);
    }, AUTO_MS);

    return () => window.clearTimeout(timer);
  }, [active, paused]);

  function go(delta: number) {
    setActive(
      (current) => (current + delta + projects.length) % projects.length,
    );
  }

  function onRailKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowRight") {
      if (event.key !== "ArrowUp" && event.key !== "ArrowLeft") return;
    }
    event.preventDefault();
    const delta =
      event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const next = (index + delta + projects.length) % projects.length;
    setActive(next);
    document.getElementById(`work-tab-${next}`)?.focus();
  }

  return (
    <div
      className="arta-work-showcase"
      dir="ltr"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setPaused(false);
        }
      }}
    >
      <div
        className="arta-work-rail"
        role="group"
        aria-label={text.work.projectsLabel}
      >
        {projects.map((item, itemIndex) => (
          <button
            key={item.slug}
            id={`work-tab-${itemIndex}`}
            type="button"
            aria-label={`${item.title[locale]} — ${item.kind[locale]}`}
            aria-pressed={itemIndex === active}
            aria-controls="work-panel"
            onClick={() => setActive(itemIndex)}
            onKeyDown={(event) => onRailKeyDown(event, itemIndex)}
            className={`arta-work-tab ${itemIndex === active ? "is-active" : ""}`}
          >
            <span className="arta-work-tab-num">
              {localeNumber(String(itemIndex + 1).padStart(2, "0"), locale)}
            </span>
            <span
              className="arta-work-tip"
              dir={locale === "fa" ? "rtl" : "ltr"}
            >
              {item.title[locale]}
            </span>
          </button>
        ))}
      </div>

      <div
        id="work-panel"
        className="arta-work-main"
        dir={locale === "fa" ? "rtl" : "ltr"}
        role="region"
        aria-labelledby="work-title"
      >
        <div className="arta-work-intro">
          <span className="arta-work-intro-icon" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 7 4 12l5 5M15 7l5 5-5 5" />
            </svg>
          </span>
          <div>
            <h2 id="work-title" className="arta-work-intro-title">
              {text.work.showcaseTitle}
            </h2>
            <p className="arta-work-intro-body">{text.work.showcaseBody}</p>
          </div>
        </div>

        <div key={project.slug} className="arta-work-slide">
          <div className="arta-work-projectline">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              <span className="font-mono text-[9px] text-accent">
                {index} / {total}
              </span>
              <h3
                className={`font-display text-base font-semibold leading-tight ${displayTracking(locale)}`}
              >
                {project.title[locale]}
              </h3>
              <span className="text-[10px] text-muted">
                {project.kind[locale]}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[10px] text-muted">
              <span className="font-mono uppercase tracking-[0.12em]">
                {text.work.by} {owner}
              </span>
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={text.openNewTab}
                  className={`inline-flex items-center gap-1 text-accent hover:underline hover:underline-offset-4 ${focusRing}`}
                >
                  {actionLabel}
                  <ArrowUpRight size={12} />
                </a>
              ) : (
                <span>{text.work.soon}</span>
              )}
            </div>
          </div>

          <div className="arta-work-frame" dir="ltr">
            <div className="arta-work-code" dir="ltr" aria-hidden="true">
              <div className="arta-work-code-bar">
                <span className="arta-work-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="arta-work-code-file">project.ts</span>
                <span className="arta-work-code-state">main*</span>
              </div>
              <div className="arta-work-code-body">
                <div className="arta-work-line">
                  <span className="arta-work-no">1</span>
                  <span>
                    <span className="arta-work-kw">const</span> project ={" "}
                    <span className="arta-work-punc">{"{"}</span>
                  </span>
                </div>
                <div className="arta-work-line">
                  <span className="arta-work-no">2</span>
                  <span>
                    {"  "}name<span className="arta-work-punc">:</span>{" "}
                    <span className="arta-work-str">
                      &quot;{project.title.en}&quot;
                    </span>
                    <span className="arta-work-punc">,</span>
                  </span>
                </div>
                <div className="arta-work-line">
                  <span className="arta-work-no">3</span>
                  <span>
                    {"  "}kind<span className="arta-work-punc">:</span>{" "}
                    <span className="arta-work-str">
                      &quot;{project.kind.en}&quot;
                    </span>
                    <span className="arta-work-punc">,</span>
                  </span>
                </div>
                <div className="arta-work-line">
                  <span className="arta-work-no">4</span>
                  <span>
                    {"  "}owner<span className="arta-work-punc">:</span>{" "}
                    <span className="arta-work-str">
                      &quot;{ownerEn.split(" ")[0]}&quot;
                    </span>
                    <span className="arta-work-punc">,</span>
                  </span>
                </div>
                <div className="arta-work-line">
                  <span className="arta-work-no">5</span>
                  <span>
                    {"  "}state<span className="arta-work-punc">:</span>{" "}
                    <span className="arta-work-str">
                      &quot;{status}&quot;
                    </span>
                    <span className="arta-work-punc">,</span>
                  </span>
                </div>
                <div className="arta-work-line">
                  <span className="arta-work-no">6</span>
                  <span>
                    {"  "}url<span className="arta-work-punc">:</span>{" "}
                    <span className="arta-work-str">&quot;{host}&quot;</span>
                    <span className="arta-work-punc">,</span>
                  </span>
                </div>
                <div className="arta-work-line">
                  <span className="arta-work-no">7</span>
                  <span className="arta-work-punc">{"};"}</span>
                </div>
                <div className="arta-work-line">
                  <span className="arta-work-no">8</span>
                  <span className="arta-work-com">
                    {"// "}
                    {String(projects.length).padStart(2, "0")} projects · one team
                  </span>
                </div>
              </div>
              <div className="arta-work-code-status">
                <span>TypeScript</span>
                <span className="arta-work-ok">ready</span>
              </div>
            </div>

            <div className="arta-work-screen">
              <div className="arta-work-browser">
                <span className="arta-work-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="arta-work-url" dir="ltr">
                  {host}
                </span>
                <span className="arta-work-browser-tag">{project.kind.en}</span>
              </div>
              <div className="arta-work-shot">
                <Image
                  src={project.image}
                  alt={project.title[locale]}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover object-top"
                />
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={text.openNewTab}
                    aria-label={`${project.title[locale]} — ${actionLabel}`}
                    className={`arta-work-open ${focusRing}`}
                  >
                    {actionLabel}
                    <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <span className="arta-work-open is-disabled">
                    {text.work.soon}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="arta-work-controls">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={text.work.previous}
                className={`arta-work-arrow ${focusRing}`}
              >
                <ArrowLeft size={16} className="rtl:-scale-x-100" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={text.work.next}
                className={`arta-work-arrow ${focusRing}`}
              >
                <ArrowRight size={16} className="rtl:-scale-x-100" />
              </button>
            </div>

            <div className="arta-work-dots" role="group">
              {projects.map((item, itemIndex) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setActive(itemIndex)}
                  aria-label={item.title[locale]}
                  aria-pressed={itemIndex === active}
                  className={`arta-work-dot ${itemIndex === active ? "is-active" : ""}`}
                >
                  <span />
                </button>
              ))}
            </div>

            <div className="arta-work-progress" aria-hidden="true">
              <span
                key={`${project.slug}-${paused ? "paused" : "running"}`}
                style={{
                  animationDuration: `${AUTO_MS}ms`,
                  animationPlayState: paused ? "paused" : "running",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
