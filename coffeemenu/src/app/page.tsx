import Image from "next/image";
import { Menu } from "@/components/menu";

export default function Home() {
  return (
    <div className="min-h-dvh pb-20 sm:pb-24">
      <header className="relative">
        <div className="relative h-[260px] overflow-hidden sm:h-[320px]">
          <Image
            src="/photos/hero-1.jpg"
            alt="لاته آرت روی فنجان"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-canvas/10 via-canvas/35 to-canvas" />
        </div>

        <div className="relative -mt-14 px-5 pb-7 text-center">
          <p className="flex items-center justify-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-gold">
            <span>کافه · از ۱۳۹۲</span>
            <span aria-hidden className="h-3 w-px bg-gold/35" />
            <span dir="ltr" className="text-muted">
              Coffee &amp; Kitchen
            </span>
          </p>
          <h1 className="mt-2 font-display text-[38px] font-normal tracking-wide text-gold-soft sm:text-[46px]">
            coffemenu
          </h1>
          <p className="mt-2 text-sm text-muted">کافه‌منو — منوی امروز</p>
        </div>

        <div className="mx-auto h-px w-[min(92%,720px)] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </header>

      <Menu />

      <footer className="border-t border-line py-7 text-center text-[11px] text-muted">
        <span className="mb-1.5 block font-display text-[15px] tracking-[0.18em] text-ink-soft">
          coffemenu
        </span>
        نسخهٔ نمایشی · قیمت‌ها به تومان · تصاویر جای‌گذاری شده‌اند
      </footer>
    </div>
  );
}
