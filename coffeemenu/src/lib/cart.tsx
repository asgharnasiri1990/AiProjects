"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { makeId, menu, type CategoryId, type MenuItem } from "@/data/menu";

const STORAGE_KEY = "coffeemenu.cart.v1";
const MAX_QTY = 99;

export type CartLine = { id: string; item: MenuItem; qty: number };
type CartState = Record<string, number>;

/** id -> item, built once so the cart can resolve prices without the category. */
const catalog = new Map<string, MenuItem>(
  (Object.entries(menu) as [CategoryId, MenuItem[]][]).flatMap(([category, items]) =>
    items.map((item) => [makeId(category, item.en), item] as const),
  ),
);

/* ---------------------------------------------------------------------------
   Module store. `useSyncExternalStore` reads it, and because the server
   snapshot is always empty, the server HTML and the hydrating client agree —
   the saved cart then appears in the re-render right after mount.
   --------------------------------------------------------------------------- */
const EMPTY: CartState = {};

let state: CartState = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function parseCart(raw: string | null): CartState {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: CartState = {};
    for (const [id, value] of Object.entries(parsed)) {
      const qty = Number(value);
      if (catalog.has(id) && Number.isFinite(qty) && qty > 0) {
        clean[id] = Math.min(MAX_QTY, Math.floor(qty));
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function getSnapshot(): CartState {
  if (!hydrated) {
    hydrated = true;
    try {
      state = parseCart(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      state = {};
    }
  }
  return state;
}

function getServerSnapshot(): CartState {
  return EMPTY;
}

function commit(next: CartState): void {
  state = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode or quota exceeded: the cart still works for this session.
  }
  for (const listener of listeners) listener();
}

type CartApi = {
  lines: CartLine[];
  count: number;
  total: number;
  qty: (id: string) => number;
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const add = useCallback((id: string) => {
    const current = getSnapshot();
    commit({ ...current, [id]: Math.min(MAX_QTY, (current[id] ?? 0) + 1) });
  }, []);

  const remove = useCallback((id: string) => {
    const current = getSnapshot();
    const next = { ...current };
    const qty = (next[id] ?? 0) - 1;
    if (qty <= 0) delete next[id];
    else next[id] = qty;
    commit(next);
  }, []);

  const clear = useCallback(() => commit({}), []);

  const value = useMemo<CartApi>(() => {
    const lines: CartLine[] = Object.entries(cart)
      .map(([id, qty]) => {
        const item = catalog.get(id);
        return item ? { id, item, qty } : null;
      })
      .filter((line): line is CartLine => line !== null);

    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      total: lines.reduce((sum, line) => sum + line.qty * line.item.price, 0),
      qty: (id) => cart[id] ?? 0,
      add,
      remove,
      clear,
    };
  }, [cart, add, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartApi {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside <CartProvider>");
  return cart;
}
