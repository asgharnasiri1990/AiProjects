export const categories = [
  { id: "coffee", fa: "قهوه", en: "Coffee" },
  { id: "iced", fa: "نوشیدنی سرد", en: "Iced Drinks" },
  { id: "tea", fa: "چای", en: "Tea" },
  { id: "juice", fa: "آبمیوه", en: "Fresh Juice" },
  { id: "smoothie", fa: "اسموتی", en: "Smoothies" },
  { id: "dessert", fa: "دسر", en: "Desserts" },
  { id: "breakfast", fa: "صبحانه", en: "Breakfast" },
  { id: "salad", fa: "سالاد و ساندویچ", en: "Salads & Sandwiches" },
] as const;

export type Category = (typeof categories)[number];
export type CategoryId = Category["id"];

/* ---------------------------------------------------------------------------
   Tags. `diet` tags drive the filter row; `feature` tags get a corner badge.
   --------------------------------------------------------------------------- */
export type TagId =
  | "vegan"
  | "vegetarian"
  | "gluten-free"
  | "caffeine-free"
  | "new"
  | "best-seller";

export const tagMeta: Record<TagId, { fa: string; en: string; kind: "diet" | "feature" }> = {
  vegan: { fa: "وگان", en: "Vegan", kind: "diet" },
  vegetarian: { fa: "گیاهی", en: "Vegetarian", kind: "diet" },
  "gluten-free": { fa: "بدون گلوتن", en: "Gluten-free", kind: "diet" },
  "caffeine-free": { fa: "بدون کافئین", en: "Caffeine-free", kind: "diet" },
  new: { fa: "جدید", en: "New", kind: "feature" },
  "best-seller": { fa: "پرفروش", en: "Best seller", kind: "feature" },
};

export const tagOrder: TagId[] = [
  "best-seller",
  "new",
  "vegan",
  "vegetarian",
  "gluten-free",
  "caffeine-free",
];

/* ---------------------------------------------------------------------------
   Options. Every `single` group is required and defaults to its first choice;
   `multi` groups are optional. Deltas are added to the base price.
   --------------------------------------------------------------------------- */
export type OptionChoice = {
  id: string;
  /** Short label for the chip row. */
  fa: string;
  /** Full label for the cart and the receipt; defaults to `fa`. */
  label?: string;
  delta?: number;
};

export type OptionGroup = {
  id: string;
  fa: string;
  en: string;
  multi?: boolean;
  /** Choice used when nothing is picked; defaults to the first one. */
  defaultId?: string;
  choices: OptionChoice[];
};

const SIZE: OptionGroup = {
  id: "size",
  fa: "اندازه",
  en: "Size",
  defaultId: "m",
  choices: [
    { id: "s", fa: "کوچک" },
    { id: "m", fa: "متوسط" },
    { id: "l", fa: "بزرگ", delta: 15000 },
  ],
};

const MILK: OptionGroup = {
  id: "milk",
  fa: "شیر",
  en: "Milk",
  choices: [
    { id: "regular", fa: "معمولی", label: "شیر معمولی" },
    { id: "oat", fa: "جو دوسر", label: "شیر جو دوسر", delta: 12000 },
    { id: "almond", fa: "بادام", label: "شیر بادام", delta: 15000 },
    { id: "none", fa: "بدون شیر" },
  ],
};

const SUGAR: OptionGroup = {
  id: "sugar",
  fa: "شکر",
  en: "Sugar",
  defaultId: "normal",
  choices: [
    { id: "none", fa: "بدون", label: "بدون شکر" },
    { id: "low", fa: "کم", label: "شکر کم" },
    { id: "normal", fa: "معمولی", label: "شکر معمولی" },
    { id: "extra", fa: "زیاد", label: "شکر زیاد" },
  ],
};

const COFFEE_EXTRAS: OptionGroup = {
  id: "extra",
  fa: "افزودنی",
  en: "Extras",
  multi: true,
  choices: [
    { id: "shot", fa: "شات اضافه", delta: 15000 },
    { id: "vanilla", fa: "سیروپ وانیل", delta: 8000 },
    { id: "caramel", fa: "سیروپ کارامل", delta: 8000 },
    { id: "cream", fa: "خامه", delta: 10000 },
  ],
};

const TEA_SERVE: OptionGroup = {
  id: "serve",
  fa: "سرو",
  en: "Serve",
  choices: [
    { id: "glass", fa: "لیوان" },
    { id: "pot", fa: "قوری", delta: 20000 },
  ],
};

const DESSERT_EXTRAS: OptionGroup = {
  id: "extra",
  fa: "افزودنی",
  en: "Extras",
  multi: true,
  choices: [
    { id: "cream", fa: "خامهٔ فرم", delta: 12000 },
    { id: "ice", fa: "بستنی", delta: 15000 },
  ],
};

const BREAKFAST_EXTRAS: OptionGroup = {
  id: "extra",
  fa: "افزودنی",
  en: "Extras",
  multi: true,
  choices: [
    { id: "syrup", fa: "شربت افرا", delta: 10000 },
    { id: "butter", fa: "کرهٔ اضافه", delta: 5000 },
    { id: "fruit", fa: "میوهٔ فصل", delta: 20000 },
  ],
};

const DRESSING: OptionGroup = {
  id: "dressing",
  fa: "سس",
  en: "Dressing",
  choices: [
    { id: "balsamic", fa: "بالزامیک" },
    { id: "honey", fa: "عسل و خردل" },
    { id: "none", fa: "بدون سس" },
  ],
};

const SALAD_EXTRAS: OptionGroup = {
  id: "extra",
  fa: "افزودنی",
  en: "Extras",
  multi: true,
  choices: [
    { id: "chicken", fa: "مرغ گریل", delta: 35000 },
    { id: "parmesan", fa: "پارمزان", delta: 15000 },
    { id: "croutons", fa: "نان تست خردشده", delta: 10000 },
  ],
};

const SANDWICH_EXTRAS: OptionGroup = {
  id: "extra",
  fa: "افزودنی",
  en: "Extras",
  multi: true,
  choices: [
    { id: "fries", fa: "سیب‌زمینی سرخ‌شده", delta: 25000 },
    { id: "cheese", fa: "پنیر اضافه", delta: 12000 },
    { id: "avocado", fa: "آووکادو", delta: 20000 },
  ],
};

export type MenuItem = {
  fa: string;
  en: string;
  desc: string;
  price: number;
  photo: string;
  tags?: TagId[];
  options?: OptionGroup[];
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
 * Placeholder photography, assigned by eye inside each category.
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
      tags: ["vegan"],
      options: [SUGAR, COFFEE_EXTRAS],
    },
    {
      fa: "آمریکانو",
      en: "Americano",
      desc: "اسپرسو و آب گرم، تلخی تمیز",
      price: 55000,
      photo: "/photos/coffee-2.jpg",
      tags: ["vegan"],
      options: [SIZE, SUGAR, COFFEE_EXTRAS],
    },
    {
      fa: "لاته",
      en: "Latte",
      desc: "شیر بخارپز و لایه‌ی نازک فوم",
      price: 85000,
      photo: "/photos/coffee-3.jpg",
      tags: ["best-seller", "vegetarian"],
      options: [SIZE, MILK, SUGAR, COFFEE_EXTRAS],
    },
    {
      fa: "کاپوچینو",
      en: "Cappuccino",
      desc: "فوم غلیظ و پودر کاکائو",
      price: 80000,
      photo: "/photos/coffee-4.jpg",
      tags: ["vegetarian"],
      options: [SIZE, MILK, SUGAR, COFFEE_EXTRAS],
    },
    {
      fa: "فلت‌وایت",
      en: "Flat White",
      desc: "اسپرسوی دوبل و شیر مخملی",
      price: 90000,
      photo: "/photos/coffee-1.jpg",
      tags: ["vegetarian"],
      options: [SIZE, MILK, COFFEE_EXTRAS],
    },
    {
      fa: "موکا",
      en: "Mocha",
      desc: "شکلات تلخ، اسپرسو و شیر",
      price: 95000,
      photo: "/photos/coffee-2.jpg",
      tags: ["vegetarian"],
      options: [SIZE, MILK, SUGAR, COFFEE_EXTRAS],
    },
    {
      fa: "قهوهٔ ترک",
      en: "Turkish Coffee",
      desc: "آسیاب نرم، دم‌کرده روی شعله",
      price: 65000,
      photo: "/photos/coffee-4.jpg",
      tags: ["vegan", "new"],
      options: [SUGAR],
    },
    {
      fa: "آفوگاتو",
      en: "Affogato",
      desc: "اسپرسوی داغ روی بستنی وانیل",
      price: 105000,
      photo: "/photos/coffee-3.jpg",
      tags: ["vegetarian", "new"],
    },
  ],

  iced: [
    {
      fa: "آیس لاته",
      en: "Iced Latte",
      desc: "اسپرسو، شیر سرد و یخ",
      price: 95000,
      photo: "/photos/iced-1.jpg",
      tags: ["best-seller", "vegetarian"],
      options: [SIZE, MILK, SUGAR, COFFEE_EXTRAS],
    },
    {
      fa: "کلد برو",
      en: "Cold Brew",
      desc: "دم سرد ۱۲ ساعته، ملایم",
      price: 90000,
      photo: "/photos/iced-2.jpg",
      tags: ["vegan"],
      options: [SIZE, SUGAR, COFFEE_EXTRAS],
    },
    {
      fa: "آیس موکا",
      en: "Iced Mocha",
      desc: "شکلات، اسپرسو و شیر سرد",
      price: 105000,
      photo: "/photos/iced-3.jpg",
      tags: ["vegetarian"],
      options: [SIZE, MILK, SUGAR, COFFEE_EXTRAS],
    },
  ],

  tea: [
    {
      fa: "چای سیاه",
      en: "Black Tea",
      desc: "دم‌کردهٔ آهسته، همراه نبات",
      price: 35000,
      photo: "/photos/tea-1.jpg",
      tags: ["vegan", "caffeine-free"],
      options: [TEA_SERVE, SUGAR],
    },
    {
      fa: "چای سبز",
      en: "Green Tea",
      desc: "برگ سبز ژاپنی، لطیف و تازه",
      price: 40000,
      photo: "/photos/tea-2.jpg",
      tags: ["vegan"],
      options: [TEA_SERVE],
    },
    {
      fa: "دمنوش به‌لیمو",
      en: "Verbena",
      desc: "آرام‌بخش، با عسل کنار",
      price: 55000,
      photo: "/photos/tea-3.jpg",
      tags: ["vegan", "caffeine-free"],
      options: [TEA_SERVE, SUGAR],
    },
    {
      fa: "چای ماسالا",
      en: "Masala Chai",
      desc: "ادویهٔ گرم هندی با شیر",
      price: 75000,
      photo: "/photos/tea-1.jpg",
      tags: ["vegetarian"],
      options: [TEA_SERVE, MILK, SUGAR],
    },
    {
      fa: "چای سفید",
      en: "White Tea",
      desc: "برگ‌های جوان، بسیار ملایم",
      price: 48000,
      photo: "/photos/tea-2.jpg",
      tags: ["vegan", "new"],
      options: [TEA_SERVE],
    },
  ],

  juice: [
    {
      fa: "آب پرتقال",
      en: "Orange",
      desc: "پرتقال تازهٔ صبح، بدون شکر",
      price: 75000,
      photo: "/photos/juice-1.jpg",
      tags: ["vegan", "gluten-free", "caffeine-free"],
      options: [SIZE],
    },
    {
      fa: "آب هویج",
      en: "Carrot",
      desc: "هویج و کمی زنجبیل",
      price: 65000,
      photo: "/photos/juice-2.jpg",
      tags: ["vegan", "gluten-free", "caffeine-free"],
      options: [SIZE],
    },
    {
      fa: "لیموناد",
      en: "Lemonade",
      desc: "لیموی تازه و برگ نعنا",
      price: 60000,
      photo: "/photos/juice-3.jpg",
      tags: ["vegan", "gluten-free", "caffeine-free"],
      options: [SIZE, SUGAR],
    },
    {
      fa: "آب سیب",
      en: "Apple",
      desc: "سیب شیرین و کمی دارچین",
      price: 70000,
      photo: "/photos/juice-1.jpg",
      tags: ["vegan", "gluten-free", "caffeine-free", "new"],
      options: [SIZE],
    },
    {
      fa: "آب انار",
      en: "Pomegranate",
      desc: "انار ترش و شیرین، تازه‌فشرده",
      price: 85000,
      photo: "/photos/juice-2.jpg",
      tags: ["vegan", "gluten-free", "caffeine-free"],
      options: [SIZE],
    },
  ],

  smoothie: [
    {
      fa: "اسموتی توت‌فرنگی",
      en: "Strawberry",
      desc: "توت‌فرنگی و ماست یونانی",
      price: 95000,
      photo: "/photos/smoothie-1.jpg",
      tags: ["vegetarian", "gluten-free"],
      options: [SIZE, MILK],
    },
    {
      fa: "اسموتی انبه",
      en: "Mango",
      desc: "انبهٔ هندی و شیر نارگیل",
      price: 105000,
      photo: "/photos/smoothie-2.jpg",
      tags: ["vegetarian", "gluten-free", "new"],
      options: [SIZE, MILK],
    },
    {
      fa: "موز و بادام‌زمینی",
      en: "Banana PB",
      desc: "موز رسیده و کرهٔ بادام‌زمینی",
      price: 110000,
      photo: "/photos/smoothie-3.jpg",
      tags: ["vegetarian", "gluten-free"],
      options: [SIZE, MILK],
    },
    {
      fa: "اسموتی سبز",
      en: "Green",
      desc: "اسفناج، سیب سبز و موز",
      price: 115000,
      photo: "/photos/smoothie-1.jpg",
      tags: ["vegan", "gluten-free"],
      options: [SIZE],
    },
  ],

  dessert: [
    {
      fa: "چیزکیک نیویورکی",
      en: "Cheesecake",
      desc: "بیسکویت کره و پنیر خامه‌ای",
      price: 120000,
      photo: "/photos/dessert-1.jpg",
      tags: ["vegetarian"],
      options: [DESSERT_EXTRAS],
    },
    {
      fa: "براونی شکلاتی",
      en: "Brownie",
      desc: "شکلات ۷۰٪ و مغز گردو",
      price: 95000,
      photo: "/photos/dessert-2.jpg",
      tags: ["vegetarian", "best-seller"],
      options: [DESSERT_EXTRAS],
    },
    {
      fa: "کروسان کره",
      en: "Croissant",
      desc: "لایه‌های کره، تازه از فر",
      price: 75000,
      photo: "/photos/dessert-3.jpg",
      tags: ["vegetarian"],
    },
    {
      fa: "تیرامیسو",
      en: "Tiramisu",
      desc: "قهوه، ماسکارپونه و کاکائو",
      price: 130000,
      photo: "/photos/dessert-4.jpg",
      tags: ["vegetarian"],
      options: [DESSERT_EXTRAS],
    },
    {
      fa: "کیک هویج",
      en: "Carrot Cake",
      desc: "هویج، گردو و فراستینگ پنیر",
      price: 110000,
      photo: "/photos/dessert-5.jpg",
      tags: ["vegetarian", "new"],
      options: [DESSERT_EXTRAS],
    },
  ],

  breakfast: [
    {
      fa: "پنکیک کلاسیک",
      en: "Classic Pancakes",
      desc: "شربت افرا و کرهٔ نمکی",
      price: 135000,
      photo: "/photos/breakfast-1.jpg",
      tags: ["vegetarian"],
      options: [BREAKFAST_EXTRAS],
    },
    {
      fa: "پنکیک بلوبری",
      en: "Blueberry",
      desc: "توت آبی تازه و خامهٔ فرم",
      price: 155000,
      photo: "/photos/breakfast-3.jpg",
      tags: ["vegetarian", "best-seller"],
      options: [BREAKFAST_EXTRAS],
    },
    {
      fa: "پنکیک کره و عسل",
      en: "Honey Butter",
      desc: "کرهٔ نمکی و عسل طبیعی",
      price: 145000,
      photo: "/photos/breakfast-2.jpg",
      tags: ["vegetarian"],
      options: [BREAKFAST_EXTRAS],
    },
    {
      fa: "پنکیک موز",
      en: "Banana Pancakes",
      desc: "موز کاراملی و گردوی بوداده",
      price: 150000,
      photo: "/photos/breakfast-1.jpg",
      tags: ["vegetarian", "new"],
      options: [BREAKFAST_EXTRAS],
    },
  ],

  salad: [
    {
      fa: "سالاد سزار",
      en: "Caesar Salad",
      desc: "کاهو، پارمزان و نان تست",
      price: 165000,
      photo: "/photos/salad-1.jpg",
      options: [SALAD_EXTRAS],
    },
    {
      fa: "سالاد فصل",
      en: "Garden Salad",
      desc: "سبزیجات تازه و دانهٔ کنجد",
      price: 135000,
      photo: "/photos/salad-2.jpg",
      tags: ["vegan", "gluten-free"],
      options: [DRESSING],
    },
    {
      fa: "ساندویچ کروسان",
      en: "Croissant Sandwich",
      desc: "مرغ گریل، پنیر و آووکادو",
      price: 175000,
      photo: "/photos/sandwich-1.jpg",
      tags: ["best-seller"],
      options: [SANDWICH_EXTRAS],
    },
    {
      fa: "ساندویچ کلاب",
      en: "Club Sandwich",
      desc: "بوقلمون، بیکن و گوجه",
      price: 185000,
      photo: "/photos/sandwich-2.jpg",
      options: [SANDWICH_EXTRAS],
    },
  ],
};

/* ---------------------------------------------------------------------------
   Lookups and option maths.
   --------------------------------------------------------------------------- */

const byId = new Map<string, MenuItem>(
  (Object.entries(menu) as [CategoryId, MenuItem[]][]).flatMap(([category, items]) =>
    items.map((item) => [makeId(category, item.en), item] as const),
  ),
);

export function findMenuItem(id: string): MenuItem | null {
  return byId.get(id) ?? null;
}

/** Every single-choice group resolved to its default, extras left empty. */
export function defaultOptions(item: MenuItem): string[] {
  return normaliseOptions(item, []);
}

/**
 * Keeps only choices this item actually offers, fills required groups with
 * their first choice, and orders the result the way the groups are declared —
 * so the same selection always produces the same cart key.
 */
export function normaliseOptions(item: MenuItem, opts: string[]): string[] {
  const out: string[] = [];
  for (const group of item.options ?? []) {
    const prefix = `${group.id}:`;
    const chosen = opts
      .filter((opt) => opt.startsWith(prefix))
      .map((opt) => opt.slice(prefix.length));

    if (group.multi) {
      for (const choice of group.choices) {
        if (chosen.includes(choice.id)) out.push(`${prefix}${choice.id}`);
      }
    } else {
      const fallback =
        group.choices.find((choice) => choice.id === group.defaultId) ?? group.choices[0];
      const pick = group.choices.find((choice) => chosen.includes(choice.id)) ?? fallback;
      out.push(`${prefix}${pick.id}`);
    }
  }
  return out;
}

export function unitPrice(item: MenuItem, opts: string[]): number {
  let total = item.price;
  for (const group of item.options ?? []) {
    const prefix = `${group.id}:`;
    for (const opt of opts) {
      if (!opt.startsWith(prefix)) continue;
      const choice = group.choices.find((c) => c.id === opt.slice(prefix.length));
      if (choice?.delta) total += choice.delta;
    }
  }
  return total;
}

/** Human labels for a selection, e.g. ["بزرگ", "شیر بادام", "شات اضافه"]. */
export function optionLabels(item: MenuItem, opts: string[]): string[] {
  const labels: string[] = [];
  for (const group of item.options ?? []) {
    const prefix = `${group.id}:`;
    for (const opt of opts) {
      if (!opt.startsWith(prefix)) continue;
      const choice = group.choices.find((c) => c.id === opt.slice(prefix.length));
      if (choice) labels.push(choice.label ?? choice.fa);
    }
  }
  return labels;
}

/** Cart key for one item plus its chosen options. */
export function makeLineKey(itemId: string, opts: string[]): string {
  return opts.length ? `${itemId}|${opts.join(",")}` : itemId;
}
