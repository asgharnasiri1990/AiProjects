import type { Metadata } from "next";
import { PracticeClient } from "@/components/practice-client";

export const metadata: Metadata = {
  title: "Practice",
  description: "Type any text you like and get the same live speed and accuracy readout as a lesson.",
};

export default function PracticePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">Free practice</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Type something of your own</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">
        Paste a paragraph, a code snippet or a quote. The player treats it exactly like a lesson:
        live speed, accuracy, and the next key highlighted on the keyboard.
      </p>

      <div className="mt-8">
        <PracticeClient />
      </div>
    </div>
  );
}
