"use client";

import { useState } from "react";
import { ItemOptions } from "@/components/item-options";
import { defaultOptions, faNumber, type MenuItem } from "@/data/menu";
import { useCart } from "@/lib/cart";

/**
 * Quantity control on a menu card. Items with options open a picker first;
 * the "+" on an existing line re-opens it so a second variant can be added.
 */
export function AddToCart({ itemId, item }: { itemId: string; item: MenuItem }) {
  const { qtyFor, add, dec } = useCart();
  const count = qtyFor(itemId);
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState<string[] | null>(null);

  const hasOptions = (item.options?.length ?? 0) > 0;

  const plus = () => {
    if (hasOptions) setOpen(true);
    else add(itemId);
  };

  return (
    <>
      {count === 0 ? (
        <button
          type="button"
          onClick={plus}
          aria-label={hasOptions ? `انتخاب گزینه‌های ${item.fa}` : "افزودن به سبد"}
          className="grid size-7 shrink-0 place-items-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:size-8"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      ) : (
        <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-gold/60 px-0.5">
          <button
            type="button"
            onClick={plus}
            aria-label="یکی بیشتر"
            className="grid size-6 place-items-center text-gold md:size-7"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          <span className="min-w-4 text-center text-[11px] font-bold text-gold md:text-[12px]">
            {faNumber(count)}
          </span>
          <button
            type="button"
            onClick={() => dec(itemId)}
            aria-label="یکی کمتر"
            className="grid size-6 place-items-center text-ink-soft md:size-7"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
              <path d="M5 12h14" />
            </svg>
          </button>
        </div>
      )}

      {open ? (
        <ItemOptions
          item={item}
          initial={last ?? defaultOptions(item)}
          onClose={() => setOpen(false)}
          onConfirm={(opts) => {
            add(itemId, opts);
            setLast(opts);
          }}
        />
      ) : null}
    </>
  );
}
