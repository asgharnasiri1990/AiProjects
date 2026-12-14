"use client";

/**
 * Progress store.
 *
 * localStorage is the only backend, so state is read once, kept in module
 * memory, and exposed through useSyncExternalStore. That avoids the
 * setState-inside-an-effect pattern the React Compiler lint rejects, and keeps
 * every consumer (lesson badges, progress page, result panel) in sync.
 */

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "typing-school.progress.v1";

export type LessonRecord = {
  attempts: number;
  bestWpm: number;
  bestAccuracy: number;
  lastWpm: number;
  lastAccuracy: number;
  completed: boolean;
  /** Best star rating (0–5), TypingClub-style. */
  bestStars: number;
  updatedAt: number;
};

export type SpeedRecord = {
  attempts: number;
  bestWpm: number;
  lastWpm: number;
  updatedAt: number;
};

export type ProgressState = {
  lessons: Record<string, LessonRecord>;
  speedTest: SpeedRecord | null;
};

const EMPTY: ProgressState = { lessons: {}, speedTest: null };

let state: ProgressState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function readStorage(): ProgressState {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      lessons: parsed.lessons ?? {},
      speedTest: parsed.speedTest ?? null,
    };
  } catch {
    return EMPTY;
  }
}

function ensureLoaded() {
  if (loaded) return;
  loaded = true;
  state = readStorage();
}

function commit(next: ProgressState) {
  state = next;
  loaded = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode or a full quota: progress stays in memory for this session.
  }
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): ProgressState {
  ensureLoaded();
  return state;
}

export function getServerSnapshot(): ProgressState {
  return EMPTY;
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function recordLesson(
  lessonId: string,
  result: { wpm: number; accuracy: number; passed: boolean; stars: number },
) {
  ensureLoaded();
  const previous = state.lessons[lessonId];
  const record: LessonRecord = {
    attempts: (previous?.attempts ?? 0) + 1,
    bestWpm: Math.max(previous?.bestWpm ?? 0, result.wpm),
    bestAccuracy: Math.max(previous?.bestAccuracy ?? 0, result.accuracy),
    lastWpm: result.wpm,
    lastAccuracy: result.accuracy,
    completed: (previous?.completed ?? false) || result.passed,
    bestStars: Math.max(previous?.bestStars ?? 0, result.stars),
    updatedAt: Date.now(),
  };

  commit({
    ...state,
    lessons: { ...state.lessons, [lessonId]: record },
  });
}

export function recordSpeedTest(wpm: number) {
  ensureLoaded();
  const previous = state.speedTest;
  commit({
    ...state,
    speedTest: {
      attempts: (previous?.attempts ?? 0) + 1,
      bestWpm: Math.max(previous?.bestWpm ?? 0, wpm),
      lastWpm: wpm,
      updatedAt: Date.now(),
    },
  });
}

export function resetProgress() {
  commit({ lessons: {}, speedTest: null });
}
