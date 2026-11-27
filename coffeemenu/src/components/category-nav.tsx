"use client";

import { useEffect, useState } from "react";

type Props = {
  categories: readonly { id: string; fa: string; en: string }[];
};

/**
 * Sticky category strip. Highlights the section currently in view; the links
 * stay plain anchors so the page works without JavaScript.
 */
export function CategoryNav({ categories }: Props) {
  const [active, setActive] = useState<string>(categories[0]?.id ?? "");

  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-72px 0px -68% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [categories]);

  return (
    <nav
      aria-label="دسته‌بندی منو"
      className="sticky top-0 z-20 border-y border-line bg-canvas/90 backdrop-blur-md"
    >
      <div className="no-bar mx-auto flex max-w-5xl gap-2 overflow-x-auto px-5 py-3">
        {categories.map((category) => {
          const isActive = category.id === active;
          return (
            <a
              key={category.id}
              href={`#${category.id}`}
              aria-current={isActive ? "true" : undefined}
              className={`flex shrink-0 flex-col items-center gap-0.5 rounded-sm border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-gold text-gold"
                  : "border-line text-muted hover:border-line-strong hover:text-ink-soft"
              }`}
            >
              {category.fa}
              <span className="text-[9px] font-medium uppercase tracking-[0.14em] opacity-70">
                {category.en}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
