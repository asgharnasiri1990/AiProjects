"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { faNumber, normaliseOptions, unitPrice, type MenuItem } from "@/data/menu";

type Props = {
  item: MenuItem;
  /** Selection to start from — the last one used for this item, or defaults. */
  initial: string[];
  onClose: () => void;
  onConfirm: (opts: string[]) => void;
};

/**
 * Option picker for one menu item. Mounted only while open, so the selection
 * can be seeded from props without an effect.
 */
export function ItemOptions({ item, initial, onClose, onConfirm }: Props) {
  const [selected, setSelected] = useState<string[]>(() => normaliseOptions(item, initial));

  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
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
  }, [close]);

  const pick = (groupId: string, choiceId: string, multi: boolean) => {
    setSelected((current) => {
      const prefix = `${groupId}:`;
      const without = current.filter((opt) => !opt.startsWith(prefix));
      if (multi) {
        const had = current.includes(`${prefix}${choiceId}`);
        return had ? without : [...current, `${prefix}${choiceId}`];
      }
      return [...without, `${prefix}${choiceId}`];
    });
  };

  const total = unitPrice(item, normaliseOptions(item, selected));

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`گزینه‌های ${item.fa}`}
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
    >
      <button
        type="button"
        aria-label="بستن"
        onClick={close}
        className="absolute inset-0 bg-canvas/85 backdrop-blur-sm"
      />

      <div className="relative flex max-h-[88dvh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border border-line bg-surface shadow-[0_-24px_70px_-20px_rgba(0,0,0,.95)] sm:rounded-2xl">
        <header className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Image
            src={item.photo}
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-sm border border-line-strong object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{item.fa}</p>
            <p className="truncate text-[10px] uppercase tracking-[0.12em] text-muted">{item.en}</p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="بستن گزینه‌ها"
            className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-gold/50 hover:text-gold"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {(item.options ?? []).map((group) => (
            <fieldset key={group.id} className="mb-4 last:mb-0">
              <legend className="mb-2 flex w-full items-baseline gap-2">
                <span className="text-[12.5px] font-semibold text-ink-soft">{group.fa}</span>
                <span className="text-[9px] uppercase tracking-[0.14em] text-muted">{group.en}</span>
                {group.multi ? (
                  <span className="mr-auto text-[10px] text-muted">چند انتخابی</span>
                ) : null}
              </legend>

              <div className="flex flex-wrap gap-2">
                {group.choices.map((choice) => {
                  const id = `${group.id}:${choice.id}`;
                  const active = selected.includes(id);
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => pick(group.id, choice.id, Boolean(group.multi))}
                      className={`rounded-full border px-3 py-1.5 text-[11.5px] transition-colors ${
                        active
                          ? "border-gold bg-gold/15 text-gold"
                          : "border-line text-ink-soft hover:border-gold/40"
                      }`}
                    >
                      {choice.fa}
                      {choice.delta ? (
                        <span className="mr-1 text-[9.5px] text-muted">+{faNumber(choice.delta)}</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <footer className="border-t border-line p-4">
          <button
            type="button"
            onClick={() => {
              onConfirm(normaliseOptions(item, selected));
              close();
            }}
            className="flex w-full items-center justify-between rounded-sm bg-gold px-4 py-3 text-sm font-bold text-canvas transition-opacity hover:opacity-90"
          >
            <span>افزودن به سبد</span>
            <span className="whitespace-nowrap">
              {faNumber(total)}
              <small className="mr-1 text-[10px] font-medium opacity-70">تومان</small>
            </span>
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
