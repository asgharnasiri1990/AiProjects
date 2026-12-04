"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { faNumber, optionLabels } from "@/data/menu";
import { useCart, type CartLine } from "@/lib/cart";

type Receipt = { lines: CartLine[]; total: number; count: number };

/**
 * Fixed order bar plus the cart sheet. Front-end only: confirming an order
 * shows an itemised summary the guest hands to staff — nothing is sent.
 */
export function CartBar() {
  const { lines, count, total, add, decLine, clear } = useCart();
  const [open, setOpen] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setReceipt(null);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const shownCount = receipt ? receipt.count : count;

  return (
    <>
      {count > 0 && !open ? (
        <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 rounded-full border border-gold/40 bg-surface/95 px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,.95)] backdrop-blur-md transition-colors hover:border-gold/70"
          >
            <span className="flex items-center gap-2 text-sm">
              <span className="grid size-6 place-items-center rounded-full bg-gold text-[11px] font-bold text-canvas">
                {faNumber(count)}
              </span>
              <span className="text-ink-soft">سبد سفارش</span>
            </span>
            <span className="text-sm font-semibold whitespace-nowrap text-gold">
              {faNumber(total)}
              <small className="mr-1 text-[10px] font-medium text-muted">تومان</small>
            </span>
          </button>
        </div>
      ) : null}

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="سبد سفارش"
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
        >
          <button
            type="button"
            aria-label="بستن"
            onClick={close}
            className="absolute inset-0 bg-canvas/85 backdrop-blur-sm"
          />

          <div className="relative flex max-h-[88dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-line bg-surface shadow-[0_-24px_70px_-20px_rgba(0,0,0,.95)] sm:rounded-2xl">
            <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
              <h2 className="text-sm font-semibold">
                {receipt ? "سفارش شما" : "سبد سفارش"}
              </h2>
              <span className="text-[11px] text-muted">
                {faNumber(shownCount)} آیتم
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="بستن سبد"
                className="mr-auto grid size-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-gold/50 hover:text-gold"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-4">
              {receipt ? (
                <div className="py-5">
                  <p className="text-center text-sm text-ink-soft">
                    سفارش شما آماده است
                  </p>
                  <p className="mt-1 text-center text-[11px] text-muted">
                    این فهرست را به گارسون نشان دهید.
                  </p>

                  <ul className="mt-5 divide-y divide-line border-y border-line">
                    {receipt.lines.map((line) => {
                      const labels = optionLabels(line.item, line.opts);
                      return (
                        <li
                          key={line.key}
                          className="flex items-baseline justify-between gap-3 py-2.5 text-[13px]"
                        >
                          <span className="min-w-0 text-ink-soft">
                            {line.item.fa}
                            <span className="mr-1.5 text-[11px] text-muted">
                              × {faNumber(line.qty)}
                            </span>
                            {labels.length > 0 ? (
                              <span className="mt-0.5 block text-[10.5px] text-muted">
                                {labels.join(" · ")}
                              </span>
                            ) : null}
                          </span>
                          <span className="whitespace-nowrap font-semibold text-gold">
                            {faNumber(line.unit * line.qty)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted">جمع کل</span>
                    <span className="font-semibold text-gold">
                      {faNumber(receipt.total)}
                      <small className="mr-1 text-[10px] font-medium text-muted">تومان</small>
                    </span>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {lines.map((line) => {
                    const labels = optionLabels(line.item, line.opts);
                    return (
                      <li key={line.key} className="flex items-center gap-3 py-3">
                        <Image
                          src={line.item.photo}
                          alt=""
                          width={44}
                          height={44}
                          className="size-11 shrink-0 rounded-sm border border-line-strong object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-semibold">
                            {line.item.fa}
                          </p>
                          {labels.length > 0 ? (
                            <p className="line-clamp-2 text-[10.5px] leading-snug text-muted">
                              {labels.join(" · ")}
                            </p>
                          ) : null}
                          <p className="text-[11px] text-muted">
                            {faNumber(line.unit)} تومان
                          </p>
                        </div>

                        <div className="flex items-center gap-1 rounded-full border border-line px-1">
                          <button
                            type="button"
                            onClick={() => add(line.itemId, line.opts)}
                            aria-label="یکی بیشتر"
                            className="grid size-6 place-items-center text-gold"
                          >
                            +
                          </button>
                          <span className="min-w-4 text-center text-[11px] font-bold">
                            {faNumber(line.qty)}
                          </span>
                          <button
                            type="button"
                            onClick={() => decLine(line.key)}
                            aria-label="یکی کمتر"
                            className="grid size-6 place-items-center text-ink-soft"
                          >
                            −
                          </button>
                        </div>

                        <span className="w-16 shrink-0 text-left text-[12.5px] font-semibold whitespace-nowrap text-gold">
                          {faNumber(line.unit * line.qty)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <footer className="border-t border-line p-4">
              {receipt ? (
                <button
                  type="button"
                  onClick={close}
                  className="w-full rounded-sm border border-gold/50 py-2.5 text-sm font-semibold text-gold"
                >
                  بستن
                </button>
              ) : (
                <>
                  <div className="mb-3 flex items-center justify-between text-sm">
                    <span className="text-muted">جمع کل</span>
                    <span className="font-semibold text-gold">
                      {faNumber(total)}
                      <small className="mr-1 text-[10px] font-medium text-muted">تومان</small>
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={count === 0}
                    onClick={() => {
                      setReceipt({ lines, total, count });
                      clear();
                    }}
                    className="w-full rounded-sm bg-gold py-3 text-sm font-bold text-canvas transition-opacity hover:opacity-90 disabled:opacity-40"
                  >
                    نهایی کردن سفارش
                  </button>
                  <p className="mt-2 text-center text-[10.5px] text-muted">
                    نسخهٔ نمایشی — سفارش به آشپزخانه ارسال نمی‌شود.
                  </p>
                </>
              )}
            </footer>
          </div>
        </div>
      ) : null}
    </>
  );
}
