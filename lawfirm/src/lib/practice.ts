import type { AppointmentMode } from "@/lib/store";

export const LAWYER_FIELD: Record<string, string> = {
  "arash-nikoufar": "corporate",
  "sara-mehrabi": "family",
  "kamran-rad": "criminal",
  "negar-soltani": "contracts",
};

export const MODES: AppointmentMode[] = ["inPerson", "online", "phone"];
