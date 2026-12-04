import type { Metadata } from "next";
import { SpeedTestClient } from "@/components/speed-test-client";

export const metadata: Metadata = {
  title: "Speed test",
  description: "A sixty-second typing test over common English words, with words per minute and accuracy.",
};

export default function SpeedTestPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-dark">Speed test</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Sixty seconds, no hints</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">
        Common English words, one minute on the clock. The test ends when the time runs out, not when
        the text does — so keep typing until the timer stops.
      </p>

      <div className="mt-8">
        <SpeedTestClient />
      </div>
    </div>
  );
}
