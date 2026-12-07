import type { Localized } from "@/lib/i18n";

export interface Project {
  slug: string;
  title: Localized;
  description: Localized;
  kind: Localized;
  image: string;
  /** null when there is no public URL yet. */
  href: string | null;
  memberSlug?: string;
  by?: Localized;
  note: Localized;
}

export const projects: Project[] = [
  {
    slug: "fesqely",
    title: { fa: "فسقلی‌شاپ", en: "FesqelyShop" },
    description: {
      fa: "فروشگاه اینترنتی عروسک‌های بافتنی دست‌ساز، با پرداخت آنلاین و پیامک سفارش.",
      en: "An online store for handmade knitted dolls, with online payment and order text messages.",
    },
    kind: { fa: "فروشگاه اینترنتی", en: "Online store" },
    image: "/images/work/fesqely.jpg",
    href: "https://fesqely.com",
    memberSlug: "amirreza",
    note: { fa: "fesqely.com", en: "fesqely.com" },
  },
  {
    slug: "andishe-arta",
    title: { fa: "اندیشه آرتا", en: "AndisheArta" },
    description: {
      fa: "سایت شرکت مهندسی تأسیسات مکانیکی در اردبیل، با استعلام قیمت آنلاین.",
      en: "A website for a mechanical installations engineering company in Ardabil, with online quote requests.",
    },
    kind: { fa: "سایت شرکتی", en: "Company site" },
    image: "/images/work/andishearta.jpg",
    href: null,
    memberSlug: "amirreza",
    note: { fa: "آدرس عمومی بعد از انتشار", en: "Public address after launch" },
  },
  {
    slug: "kafeyar",
    title: { fa: "کافه‌یار", en: "Kafeyar" },
    description: {
      fa: "منوی آنلاین کافه، فارسی و مناسب گوشی.",
      en: "A Persian digital menu for a café, made for phones.",
    },
    kind: { fa: "منوی دیجیتال", en: "Digital menu" },
    image: "/images/work/kafeyar.jpg",
    href: "https://menu-online-fawn.vercel.app",
    memberSlug: "hadi",
    note: { fa: "menu-online-fawn.vercel.app", en: "menu-online-fawn.vercel.app" },
  },
  {
    slug: "coffee-menu",
    title: { fa: "کافه منو", en: "Coffeemenu" },
    description: {
      fa: "منوی دیجیتال کافه با ۳۸ آیتم، دسته‌بندی، فیلترهای وگان و گیاهی و قیمت‌های به‌روز.",
      en: "A digital café menu with 38 items, categories, vegan and vegetarian filters, and live prices.",
    },
    kind: { fa: "منوی دیجیتال", en: "Digital menu" },
    image: "/images/work/coffee-rest.jpg",
    href: "https://coffee-rest.vercel.app/",
    by: { fa: "تیم آرتا کد", en: "ARTA CODE" },
    note: { fa: "coffee-rest.vercel.app", en: "coffee-rest.vercel.app" },
  },
  {
    slug: "hadi-digital",
    title: { fa: "هادی دیجیتال", en: "Hadi Digital" },
    description: {
      fa: "فروشگاه اینترنتی کالای دیجیتال، با حساب کاربری، سبد خرید و سفارش.",
      en: "An online electronics store with accounts, a cart and orders.",
    },
    kind: { fa: "فروشگاه اینترنتی", en: "Online store" },
    image: "/images/work/hadistore.jpg",
    href: "https://hadi-digital.ir",
    memberSlug: "hadi",
    note: { fa: "hadi-digital.ir", en: "hadi-digital.ir" },
  },
  {
    slug: "price-compare",
    title: { fa: "مقایسهٔ قیمت گوشی", en: "Phone price comparison" },
    description: {
      fa: "ابزار آنلاین برای پیدا کردن ارزان‌ترین قیمت گوشی بین فروشگاه‌ها.",
      en: "An online tool that finds the cheapest price for a phone across Iranian stores.",
    },
    kind: { fa: "ابزار وب", en: "Web tool" },
    image: "/images/work/price.jpg",
    href: "https://github.com/asgharnasiri1990/AiProjects/tree/main/price-compare",
    memberSlug: "asghar",
    note: { fa: "سورس در گیت‌هاب", en: "Source on GitHub" },
  },
  {
    slug: "nab-tesla",
    title: { fa: "ناب تسلا", en: "Nab Tesla" },
    description: {
      fa: "سایت استودیوی طراحی وب و سئو در اردبیل.",
      en: "A website for a web design and SEO studio in Ardabil.",
    },
    kind: { fa: "سایت آژانس", en: "Agency site" },
    image: "/images/work/nab-tesla.webp",
    href: "https://ardup.ir/",
    memberSlug: "asghar",
    note: { fa: "ardup.ir", en: "ardup.ir" },
  },
  {
    slug: "elora-beauty",
    title: { fa: "الورا بیوتی", en: "Elora Beauty" },
    description: {
      fa: "سالن زیبایی با خدمات، قیمت‌ها و رزرو آنلاین.",
      en: "A salon site with services, prices and online booking.",
    },
    kind: { fa: "سالن زیبایی", en: "Beauty salon" },
    image: "/images/work/elora-beauty.webp",
    href: "https://elora-beauty-beryl.vercel.app/",
    memberSlug: "asghar",
    note: {
      fa: "elora-beauty.vercel.app",
      en: "elora-beauty.vercel.app",
    },
  },
];
