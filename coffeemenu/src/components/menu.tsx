"use client";

import Image from "next/image";
import { useState } from "react";
import { AddToCart } from "@/components/add-to-cart";
import { CategoryNav } from "@/components/category-nav";
import {
  categories,
  faNumber,
  makeId,
  menu,
  tagMeta,
  tagOrder,
  type TagId,
} from "@/data/menu";

type Filter = TagId | "all";

/** How many items carry each tag — shown on the filter chips. */
const TAG_COUNTS = (() => {
  const counts = new Map<TagId, number>();
  for (const items of Object.values(menu)) {
    for (const item of items) {
      for (const tag of item.tags ?? []) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
  }
  return counts;
})();

const FILTERS: { id: Filter; fa: string }[] = [
  { id: "all", fa: "همه" },
  ...tagOrder.map((id) => ({ id, fa: tagMeta[id].fa })),
];

/**
 * Filter row, sticky category strip and the card grid. Client-side because
 * filtering is local — the markup is still server-rendered on first paint.
 */
export function Menu() {
  const [filter, setFilter] = useState<Filter>("all");

  const groups = categories
    .map((category) => ({
      category,
      items: menu[category.id].filter(
        (item) => filter === "all" || (item.tags ?? []).includes(filter),
      ),
    }))
    .filter((group) => group.items.length > 0);

  const visibleCategories = groups.map((group) => group.category);

  return (
    <>
      <CategoryNav key={filter} categories={visibleCategories} />

      <div className="border-b border-line bg-canvas">
        <div className="no-bar mx-auto flex max-w-5xl gap-2 overflow-x-auto px-5 py-2.5">
          {FILTERS.map((chip) => {
            const active = filter === chip.id;
            const count = chip.id === "all" ? null : TAG_COUNTS.get(chip.id) ?? 0;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(chip.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] transition-colors ${
                  active
                    ? "border-gold bg-gold/15 text-gold"
                    : "border-line text-muted hover:border-line-strong hover:text-ink-soft"
                }`}
              >
                {chip.fa}
                {count ? (
                  <span className={`text-[9.5px] ${active ? "text-gold/80" : "text-muted/70"}`}>
                    {faNumber(count)}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {faNumber(groups.reduce((sum, group) => sum + group.items.length, 0))} آیتم
      </p>

      <main className="mx-auto max-w-5xl px-5 pb-16">
        {groups.map(({ category, items }) => (
          <section key={category.id} id={category.id} className="scroll-mt-[70px]">
            <div className="mb-4 mt-9 flex items-baseline gap-3">
              <h2 className="font-display text-2xl font-normal text-gold-soft">{category.fa}</h2>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted">{category.en}</span>
              <span className="h-px flex-1 bg-gradient-to-l from-line-strong to-transparent" />
            </div>

            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
              {items.map((item) => {
                const feature = (item.tags ?? []).find((tag) => tagMeta[tag].kind === "feature");
                const diet = (item.tags ?? []).filter((tag) => tagMeta[tag].kind === "diet").slice(0, 2);

                return (
                  <li
                    key={item.en}
                    className="overflow-hidden rounded-sm border border-line bg-surface"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={item.photo}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 33vw, 50vw"
                        className="object-cover brightness-90 transition-transform duration-500 hover:scale-[1.03]"
                      />
                      {feature ? (
                        <span className="absolute right-2 top-2 rounded-full border border-gold/50 bg-canvas/85 px-2 py-0.5 text-[8px] font-bold text-gold backdrop-blur-sm md:right-3 md:top-3 md:px-2.5 md:py-1 md:text-[9.5px]">
                          {tagMeta[feature].fa}
                        </span>
                      ) : null}
                    </div>

                    <div className="p-2.5 md:p-4">
                      <div className="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-3">
                        <h3 className="truncate text-[12.5px] font-semibold md:text-[15px]">
                          {item.fa}
                        </h3>
                        <span className="truncate text-[8.5px] font-medium uppercase tracking-[0.1em] text-muted md:shrink-0 md:text-[10px] md:tracking-[0.12em]">
                          {item.en}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[10.5px] leading-snug text-muted md:text-[12.5px] md:leading-relaxed">
                        {item.desc}
                      </p>

                      {diet.length > 0 ? (
                        <ul className="mt-1.5 flex flex-wrap gap-1">
                          {diet.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-line-strong px-1.5 py-px text-[7.5px] text-muted md:text-[9px]"
                            >
                              {tagMeta[tag].fa}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-line pt-2 md:mt-3 md:pt-3">
                        <span className="text-[11.5px] font-semibold whitespace-nowrap text-gold md:text-[15px]">
                          {faNumber(item.price)}
                          <small className="mr-1 text-[8.5px] font-medium text-muted md:text-[10px]">
                            تومان
                          </small>
                        </span>
                        <AddToCart itemId={makeId(category.id, item.en)} item={item} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
