import Image from "next/image";
import { AddToCart } from "@/components/add-to-cart";
import { CategoryNav } from "@/components/category-nav";
import { categories, faNumber, makeId, menu } from "@/data/menu";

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

      <CategoryNav categories={categories} />

      <main className="mx-auto max-w-5xl px-5 pb-16">
        {categories.map((category) => (
          <section key={category.id} id={category.id} className="scroll-mt-[70px]">
            <div className="mb-4 mt-9 flex items-baseline gap-3">
              <h2 className="font-display text-2xl font-normal text-gold-soft">
                {category.fa}
              </h2>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
                {category.en}
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-line-strong to-transparent" />
            </div>

            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
              {menu[category.id].map((item) => (
                <li
                  key={item.fa}
                  className="overflow-hidden rounded-sm border border-line bg-surface"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.photo}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="object-cover brightness-90 transition-transform duration-500 hover:scale-[1.03]"
                    />
                    {item.badge ? (
                      <span className="absolute right-2 top-2 rounded-full border border-gold/50 bg-canvas/85 px-2 py-0.5 text-[8px] font-bold text-gold backdrop-blur-sm md:right-3 md:top-3 md:px-2.5 md:py-1 md:text-[9.5px]">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>

                  <div className="p-2.5 md:p-4">
                    <div className="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-3">
                      <h3 className="truncate text-[12.5px] font-semibold md:text-[15px]">
                        {item.fa}
                      </h3>
                      <span className="truncate text-[8.5px] font-medium uppercase tracking-[0.1em] text-muted md:shrink-0 md:text-[10px] md:tracking-[0.12em]">
                        {item.en}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[10.5px] leading-snug text-muted md:text-[12.5px] md:leading-relaxed">
                      {item.desc}
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-line pt-2 md:mt-3 md:pt-3">
                      <span className="text-[11.5px] font-semibold whitespace-nowrap text-gold md:text-[15px]">
                        {faNumber(item.price)}
                        <small className="mr-1 text-[8.5px] font-medium text-muted md:text-[10px]">
                          تومان
                        </small>
                      </span>
                      <AddToCart id={makeId(category.id, item.en)} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>

      <footer className="border-t border-line py-7 text-center text-[11px] text-muted">
        <span className="mb-1.5 block font-display text-[15px] tracking-[0.18em] text-ink-soft">
          coffemenu
        </span>
        نسخهٔ نمایشی · قیمت‌ها به تومان · تصاویر جای‌گذاری شده‌اند
      </footer>
    </div>
  );
}
