"use client";

import { useCart } from "@/lib/cart";
import { faNumber } from "@/data/menu";

/**
 * Quantity control on a menu card: a gold "+" until the item is in the cart,
 * then a compact stepper.
 */
export function AddToCart({ id }: { id: string }) {
  const { qty, add, remove } = useCart();
  const count = qty(id);

  if (count === 0) {
    return (
      <button
        type="button"
        onClick={() => add(id)}
        aria-label="افزودن به سبد"
        className="grid size-7 shrink-0 place-items-center rounded-full border border-gold/60 text-gold transition-colors hover:bg-gold hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:size-8"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    );
  }

  return (
    <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-gold/60 px-0.5">
      <button
        type="button"
        onClick={() => add(id)}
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
        onClick={() => remove(id)}
        aria-label="یکی کمتر"
        className="grid size-6 place-items-center text-ink-soft md:size-7"
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
          <path d="M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
