export const categories = [
  { id: "coffee", fa: "قهوه", en: "Coffee" },
  { id: "tea", fa: "چای", en: "Tea" },
  { id: "juice", fa: "آبمیوه", en: "Fresh Juice" },
  { id: "smoothie", fa: "اسموتی", en: "Smoothies" },
  { id: "dessert", fa: "دسر", en: "Desserts" },
  { id: "breakfast", fa: "صبحانه", en: "Breakfast" },
] as const;

export type Category = (typeof categories)[number];
export type CategoryId = Category["id"];

export type MenuItem = {
  fa: string;
  en: string;
  desc: string;
  price: number;
  badge?: string;
  photo: string;
};

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** Stable cart key for an item: "coffee:latte", "dessert:cheesecake". */
export function makeId(category: CategoryId, en: string): string {
  const slug = en
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${category}:${slug}`;
}

/** 45000 -> "۴۵٬۰۰۰" — no ICU dependency, same output everywhere. */
export function faNumber(value: number): string {
  return String(value)
    .replace(/\B(?=(\d{3})+(?!\d))/g, "٬")
    .replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

/**
 * Placeholder photography, assigned round-robin inside each category.
 * Swap `photo` for the shop's own shots; the layout adapts to any aspect.
 */
export const menu: Record<CategoryId, MenuItem[]> = {
  coffee: [
    {
      fa: "اسپرسو",
      en: "Espresso",
      desc: "تک‌شات غلیظ با کِرِمای فندقی",
      price: 45000,
      photo: "/photos/coffee-1.jpg",
    },
    {
      fa: "آمریکانو",
      en: "Americano",
      desc: "اسپرسو و آب گرم، تلخی تمیز",
      price: 55000,
      photo: "/photos/coffee-2.jpg",
    },
    {
      fa: "لاته",
      en: "Latte",
      desc: "شیر بخارپز و لایه‌ی نازک فوم",
      price: 85000,
      badge: "پرفروش",
      photo: "/photos/coffee-3.jpg",
    },
    {
      fa: "کاپوچینو",
      en: "Cappuccino",
      desc: "فوم غلیظ و پودر کاکائو",
      price: 80000,
      photo: "/photos/coffee-4.jpg",
    },
    {
      fa: "فلت‌وایت",
      en: "Flat White",
      desc: "اسپرسوی دوبل و شیر مخملی",
      price: 90000,
      photo: "/photos/coffee-1.jpg",
    },
    {
      fa: "موکا",
      en: "Mocha",
      desc: "شکلات تلخ، اسپرسو و شیر",
      price: 95000,
      photo: "/photos/coffee-2.jpg",
    },
  ],

  tea: [
    {
      fa: "چای سیاه",
      en: "Black Tea",
      desc: "دم‌کردهٔ آهسته، همراه نبات",
      price: 35000,
      photo: "/photos/tea-1.jpg",
    },
    {
      fa: "چای سبز",
      en: "Green Tea",
      desc: "برگ سبز ژاپنی، لطیف و تازه",
      price: 40000,
      photo: "/photos/tea-2.jpg",
    },
    {
      fa: "دمنوش به‌لیمو",
      en: "Verbena",
      desc: "آرام‌بخش، با عسل کنار",
      price: 55000,
      photo: "/photos/tea-3.jpg",
    },
    {
      fa: "چای ماسالا",
      en: "Masala Chai",
      desc: "ادویهٔ گرم هندی با شیر",
      price: 75000,
      badge: "گیاهی",
      photo: "/photos/tea-1.jpg",
    },
  ],

  juice: [
    {
      fa: "آب پرتقال",
      en: "Orange",
      desc: "پرتقال تازهٔ صبح، بدون شکر",
      price: 75000,
      photo: "/photos/juice-1.jpg",
    },
    {
      fa: "آب هویج",
      en: "Carrot",
      desc: "هویج و کمی زنجبیل",
      price: 65000,
      photo: "/photos/juice-2.jpg",
    },
    {
      fa: "لیموناد",
      en: "Lemonade",
      desc: "لیموی تازه و برگ نعنا",
      price: 60000,
      photo: "/photos/juice-3.jpg",
    },
  ],

  smoothie: [
    {
      fa: "اسموتی توت‌فرنگی",
      en: "Strawberry",
      desc: "توت‌فرنگی و ماست یونانی",
      price: 95000,
      photo: "/photos/smoothie-1.jpg",
    },
    {
      fa: "اسموتی انبه",
      en: "Mango",
      desc: "انبهٔ هندی و شیر نارگیل",
      price: 105000,
      badge: "جدید",
      photo: "/photos/smoothie-2.jpg",
    },
    {
      fa: "موز و بادام‌زمینی",
      en: "Banana PB",
      desc: "موز رسیده و کرهٔ بادام‌زمینی",
      price: 110000,
      photo: "/photos/smoothie-3.jpg",
    },
  ],

  dessert: [
    {
      fa: "چیزکیک نیویورکی",
      en: "Cheesecake",
      desc: "بیسکویت کره و پنیر خامه‌ای",
      price: 120000,
      photo: "/photos/dessert-1.jpg",
    },
    {
      fa: "براونی شکلاتی",
      en: "Brownie",
      desc: "شکلات ۷۰٪ و مغز گردو",
      price: 95000,
      photo: "/photos/dessert-2.jpg",
    },
    {
      fa: "کروسان کره",
      en: "Croissant",
      desc: "لایه‌های کره، تازه از فر",
      price: 75000,
      photo: "/photos/dessert-3.jpg",
    },
    {
      fa: "تیرامیسو",
      en: "Tiramisu",
      desc: "قهوه، ماسکارپونه و کاکائو",
      price: 130000,
      photo: "/photos/dessert-4.jpg",
    },
  ],

  breakfast: [
    {
      fa: "پنکیک کلاسیک",
      en: "Classic Pancakes",
      desc: "شربت افرا و کرهٔ نمکی",
      price: 135000,
      photo: "/photos/breakfast-1.jpg",
    },
    {
      fa: "پنکیک بلوبری",
      en: "Blueberry",
      desc: "توت آبی تازه و خامهٔ فرم",
      price: 155000,
      photo: "/photos/breakfast-3.jpg",
    },
    {
      fa: "پنکیک کره و عسل",
      en: "Honey Butter",
      desc: "کرهٔ نمکی و عسل طبیعی",
      price: 145000,
      photo: "/photos/breakfast-2.jpg",
    },
  ],
};
