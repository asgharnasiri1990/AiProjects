"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { defaultLang, getDict, type Dict, type Lang } from "@/content";

const LANG_KEY = "haghsetan.lang.v1";

let cached: Lang | null = null;
const listeners = new Set<() => void>();

function read(): Lang {
  if (typeof window === "undefined") return defaultLang;
  const stored = window.localStorage.getItem(LANG_KEY);
  return stored === "en" ? "en" : "fa";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Lang {
  if (!cached) cached = read();
  return cached;
}

function getServerSnapshot(): Lang {
  return defaultLang;
}

export function setLanguage(next: Lang) {
  cached = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(LANG_KEY, next);
    window.document.documentElement.lang = next;
    window.document.documentElement.dir = next === "fa" ? "rtl" : "ltr";
  }
  listeners.forEach((listener) => listener());
}

type LangContextValue = {
  lang: Lang;
  dict: Dict;
  dir: "rtl" | "ltr";
  setLang: (next: Lang) => void;
  toggle: () => void;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const dir: "rtl" | "ltr" = lang === "fa" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      dict: getDict(lang),
      dir,
      setLang: setLanguage,
      toggle: () => setLanguage(lang === "fa" ? "en" : "fa"),
    }),
    [lang, dir],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
