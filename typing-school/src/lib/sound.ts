"use client";

import { useSyncExternalStore } from "react";

/**
 * Mechanical-keyboard sounds, synthesised with Web Audio: a short filtered
 * noise burst plus a low thock. No audio files, so nothing to load or licence.
 *
 * The on/off preference lives in localStorage and is exposed through
 * useSyncExternalStore, the same pattern as the progress store.
 */

const STORAGE_KEY = "typing-school.sound.v1";

let enabled = true;
let loaded = false;
let context: AudioContext | null = null;
const listeners = new Set<() => void>();

function readPreference(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

function ensureLoaded() {
  if (loaded) return;
  loaded = true;
  enabled = readPreference();
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): boolean {
  ensureLoaded();
  return enabled;
}

export function getServerSnapshot(): boolean {
  return true;
}

export function useSoundEnabled(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function toggleSound(): boolean {
  ensureLoaded();
  enabled = !enabled;
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Private mode: the choice just won't survive a reload.
  }
  emit();
  if (enabled) playKey("key");
  return enabled;
}

function audioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!context) {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === "suspended") void context.resume();
  return context;
}

type Sound = "key" | "space" | "error";

/** Fire a click. Safe to call on every keystroke; it is cheap and silent when off. */
export function playKey(kind: Sound) {
  ensureLoaded();
  if (!enabled) return;

  const audio = audioContext();
  if (!audio) return;

  const now = audio.currentTime;
  const peak = kind === "error" ? 0.12 : kind === "space" ? 0.08 : 0.06;
  const tone = kind === "error" ? 480 : kind === "space" ? 760 : 1850;

  // Noise burst: the plastic "clack".
  const length = Math.max(1, Math.floor(audio.sampleRate * 0.05));
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }

  const burst = audio.createBufferSource();
  burst.buffer = buffer;

  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = tone;
  filter.Q.value = 0.9;

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

  burst.connect(filter);
  filter.connect(gain);
  gain.connect(audio.destination);
  burst.start(now);

  // Low thock: the switch bottoming out.
  const thock = audio.createOscillator();
  const thockGain = audio.createGain();
  thock.type = "triangle";
  thock.frequency.setValueAtTime(kind === "space" ? 90 : 150, now);
  thock.frequency.exponentialRampToValueAtTime(kind === "space" ? 60 : 95, now + 0.05);
  thockGain.gain.setValueAtTime(peak * 0.7, now);
  thockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
  thock.connect(thockGain);
  thockGain.connect(audio.destination);
  thock.start(now);
  thock.stop(now + 0.08);
}
