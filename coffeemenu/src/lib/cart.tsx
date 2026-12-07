"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  defaultOptions,
  findMenuItem,
  makeLineKey,
  normaliseOptions,
  unitPrice,
  type MenuItem,
} from "@/data/menu";

const STORAGE_KEY = "coffeemenu.cart.v2";
const MAX_QTY = 99;

export type CartLine = {
  /** Item id + options, e.g. "coffee:latte|milk:oat,size:m". */
  key: string;
  itemId: string;
  item: MenuItem;
  /** Normalised option ids, e.g. ["size:m", "milk:oat"]. */
  opts: string[];
  qty: number;
  /** Price of one unit including option deltas. */
  unit: number;
};

type LineData = { item: string; opts: string[]; qty: number };
type CartState = Record<string, LineData>;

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
    for (const value of Object.values(parsed)) {
      if (!value || typeof value !== "object") continue;
      const line = value as Partial<LineData>;
      const item = typeof line.item === "string" ? findMenuItem(line.item) : null;
      if (!item) continue;

      const qty = Number(line.qty);
      if (!Number.isFinite(qty) || qty <= 0) continue;

      const opts = normaliseOptions(item, Array.isArray(line.opts) ? line.opts.filter((o) => typeof o === "string") : []);
      const key = makeLineKey(line.item as string, opts);
      const safeQty = Math.min(MAX_QTY, Math.floor(qty));
      const existing = clean[key];
      clean[key] = { item: line.item as string, opts, qty: existing ? Math.min(MAX_QTY, existing.qty + safeQty) : safeQty };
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
  /** Total quantity of one item across every option combination. */
  qtyFor: (itemId: string) => number;
  /** Add one unit; options default to the item's defaults when omitted. */
  add: (itemId: string, opts?: string[]) => void;
  /** Drop one unit of the most recently added line of this item. */
  dec: (itemId: string) => void;
  /** Drop one unit of one specific line. */
  decLine: (key: string) => void;
  removeLine: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const add = useCallback((itemId: string, opts?: string[]) => {
    const item = findMenuItem(itemId);
    if (!item) return;

    const normalised = normaliseOptions(item, opts ?? defaultOptions(item));
    const key = makeLineKey(itemId, normalised);
    const current = getSnapshot();
    const qty = Math.min(MAX_QTY, (current[key]?.qty ?? 0) + 1);
    commit({ ...current, [key]: { item: itemId, opts: normalised, qty } });
  }, []);

  const dec = useCallback((itemId: string) => {
    const current = getSnapshot();
    // Object key order is insertion order, so this is the last line added.
    const key = Object.keys(current).reverse().find((k) => current[k].item === itemId);
    if (!key) return;

    const next = { ...current };
    const qty = next[key].qty - 1;
    if (qty <= 0) delete next[key];
    else next[key] = { ...next[key], qty };
    commit(next);
  }, []);

  const decLine = useCallback((key: string) => {
    const current = getSnapshot();
    const line = current[key];
    if (!line) return;

    const next = { ...current };
    if (line.qty <= 1) delete next[key];
    else next[key] = { ...line, qty: line.qty - 1 };
    commit(next);
  }, []);

  const removeLine = useCallback((key: string) => {
    const current = getSnapshot();
    if (!current[key]) return;
    const next = { ...current };
    delete next[key];
    commit(next);
  }, []);

  const clear = useCallback(() => commit({}), []);

  const value = useMemo<CartApi>(() => {
    const lines: CartLine[] = Object.entries(cart).map(([key, line]) => {
      const item = findMenuItem(line.item) as MenuItem;
      return { key, itemId: line.item, item, opts: line.opts, qty: line.qty, unit: unitPrice(item, line.opts) };
    });

    const qtyByItem = new Map<string, number>();
    for (const line of lines) {
      qtyByItem.set(line.itemId, (qtyByItem.get(line.itemId) ?? 0) + line.qty);
    }

    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      total: lines.reduce((sum, line) => sum + line.qty * line.unit, 0),
      qtyFor: (itemId) => qtyByItem.get(itemId) ?? 0,
      add,
      dec,
      decLine,
      removeLine,
      clear,
    };
  }, [cart, add, dec, decLine, removeLine, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartApi {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside <CartProvider>");
  return cart;
}
