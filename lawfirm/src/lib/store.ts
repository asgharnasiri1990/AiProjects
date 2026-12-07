"use client";

import { useSyncExternalStore } from "react";
import { isoDate, upcomingDays } from "@/lib/format";

export type AppointmentMode = "inPerson" | "online" | "phone";
export type AppointmentStatus = "confirmed" | "pending" | "done" | "cancelled";

export type Appointment = {
  id: string;
  lawyer: string;
  field: string;
  date: string;
  time: string;
  mode: AppointmentMode;
  status: AppointmentStatus;
  createdAt: number;
};

export type User = {
  phone: string;
  name: string;
  joinedAt: number;
};

export type Profile = {
  name: string;
  family: string;
  nationalId: string;
  email: string;
  city: string;
  address: string;
};

export type AppState = {
  user: User | null;
  profile: Profile;
  appointments: Appointment[];
};

export const EMPTY_PROFILE: Profile = {
  name: "",
  family: "",
  nationalId: "",
  email: "",
  city: "",
  address: "",
};

const STATE_KEY = "haghsetan.state.v1";

const EMPTY_STATE: AppState = { user: null, profile: EMPTY_PROFILE, appointments: [] };

let cached: AppState | null = null;
const listeners = new Set<() => void>();

function safeParse(raw: string | null): AppState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<AppState>;
    if (!data || typeof data !== "object") return null;
    const appointments = Array.isArray(data.appointments)
      ? data.appointments.filter(
          (a): a is Appointment =>
            !!a && typeof a.id === "string" && typeof a.date === "string" && typeof a.time === "string",
        )
      : [];
    return {
      user: data.user && typeof data.user.phone === "string" ? data.user : null,
      profile: { ...EMPTY_PROFILE, ...(data.profile ?? {}) },
      appointments,
    };
  } catch {
    return null;
  }
}

function read(): AppState {
  if (typeof window === "undefined") return EMPTY_STATE;
  return safeParse(window.localStorage.getItem(STATE_KEY)) ?? EMPTY_STATE;
}

function persist(next: AppState) {
  cached = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STATE_KEY, JSON.stringify(next));
    } catch {
      /* quota / private mode: keep the in-memory state */
    }
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STATE_KEY) {
      cached = read();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): AppState {
  if (!cached) cached = read();
  return cached;
}

function getServerSnapshot(): AppState {
  return EMPTY_STATE;
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function update(mutate: (state: AppState) => AppState) {
  persist(mutate(getSnapshot()));
}

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

/** A demo appointment so a fresh account does not open on an empty panel. */
function seedAppointment(phone: string): Appointment {
  const day = upcomingDays(3)[2] ?? new Date();
  return {
    id: `seed-${phone}`,
    lawyer: "arash-nikoufar",
    field: "corporate",
    date: isoDate(day),
    time: "14:30",
    mode: "inPerson",
    status: "confirmed",
    createdAt: Date.now(),
  };
}

export function signIn(phone: string, name = ""): User {
  const state = getSnapshot();
  const existing = state.user && state.user.phone === phone ? state.user : null;

  if (existing) {
    const user = name ? { ...existing, name } : existing;
    update((s) => ({ ...s, user, profile: { ...s.profile, name: name || s.profile.name } }));
    return user;
  }

  const user: User = { phone, name, joinedAt: Date.now() };
  update((s) => ({
    ...s,
    user,
    profile: { ...EMPTY_PROFILE, name },
    appointments: s.appointments.length ? s.appointments : [seedAppointment(phone)],
  }));
  return user;
}

export function signOut() {
  update((s) => ({ ...s, user: null, appointments: [] }));
}

export function updateProfile(patch: Partial<Profile>): Profile {
  let next: Profile = EMPTY_PROFILE;
  update((s) => {
    next = { ...s.profile, ...patch };
    const user = s.user ? { ...s.user, name: next.name || s.user.name } : s.user;
    return { ...s, profile: next, user };
  });
  return next;
}

export type NewAppointment = Pick<Appointment, "lawyer" | "field" | "date" | "time" | "mode">;

export function addAppointment(input: NewAppointment): Appointment {
  const appointment: Appointment = {
    ...input,
    id: uid(),
    status: "confirmed",
    createdAt: Date.now(),
  };
  update((s) => ({ ...s, appointments: [appointment, ...s.appointments] }));
  return appointment;
}

export function cancelAppointment(id: string) {
  update((s) => ({
    ...s,
    appointments: s.appointments.map((a) => (a.id === id ? { ...a, status: "cancelled" } : a)),
  }));
}

export const SLOT_TIMES = ["09:00", "09:45", "10:30", "11:15", "12:00", "14:30", "15:15", "16:00"];

function hash(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) h = (h * 31 + input.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * A slot is unavailable when the visitor already holds it, or when the
 * deterministic demo schedule says it is taken. Everyone sees the same demo
 * pattern; real availability would come from the server.
 */
export function isSlotTaken(
  appointments: Appointment[],
  lawyer: string,
  date: string,
  time: string,
): boolean {
  const mine = appointments.some(
    (a) =>
      a.lawyer === lawyer &&
      a.date === date &&
      a.time === time &&
      a.status !== "cancelled",
  );
  if (mine) return true;
  return hash(`${lawyer}|${date}|${time}`) % 9 < 3;
}
