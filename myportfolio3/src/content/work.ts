import type { Localized } from "@/lib/i18n";

export type WorkCategory = "web" | "tools";

export interface WorkItem {
  slug: string;
  index: string;
  title: Localized;
  summary: Localized;
  category: WorkCategory;
  categoryLabel: Localized;
  stack: string[];
  image: string;
  /** Source repository, when there is one. */
  source?: string;
  /** Live site, used when there is no public repository. */
  live?: string;
  /** Temporary filler card, waiting for the real build. */
  placeholder?: boolean;
}

/**
 * The featured projects, one tile per live URL. Screenshots live in
 * /public/images and are real captures of the running sites — do not swap them
 * for stock images.
 */
export const work: WorkItem[] = [
  {
    slug: "this-site",
    index: "01",
    title: { en: "This site", fa: "همین سایت" },
    summary: {
      en: "A monochrome, bilingual portfolio built entirely from data.",
      fa: "نمونه‌کار مونوکروم و دوزبانه که همه‌چیزش از داده ساخته می‌شود.",
    },
    category: "web",
    categoryLabel: { en: "Web design", fa: "طراحی وب" },
    stack: ["Next.js", "RTL", "TypeScript"],
    image: "/images/work-site-2.webp",
    source: "https://github.com/asgharnasiri1990/AiProjects",
    live: "https://asgharnasiri.vercel.app",
  },
  {
    slug: "payamshop",
    index: "02",
    title: { en: "PayamShop", fa: "پیام‌شاپ" },
    summary: {
      en: "Persian mobile store: phones, watches and accessories.",
      fa: "فروشگاه موبایل فارسی: گوشی، ساعت هوشمند و لوازم جانبی.",
    },
    category: "web",
    categoryLabel: { en: "Online store", fa: "فروشگاه آنلاین" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-payamshop.webp",
    live: "https://payamshop.vercel.app",
  },
  {
    slug: "coffe-menu",
    index: "03",
    title: { en: "CoffeMenu", fa: "کافه‌منو" },
    summary: {
      en: "A coffee menu with live prices in Toman.",
      fa: "منوی کافه با قیمت‌های به‌روز به تومان.",
    },
    category: "tools",
    categoryLabel: { en: "Café menu", fa: "منوی کافه" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-coffee.webp",
    live: "https://coffee-rest.vercel.app",
  },
  {
    slug: "haghsetan-law",
    index: "04",
    title: { en: "Haghsetan Law", fa: "دفتر وکلای حق‌ستان" },
    summary: {
      en: "A bilingual law office with booking and a client portal.",
      fa: "دفتر وکلای دوزبانه با رزرو نوبت و پنل موکل.",
    },
    category: "web",
    categoryLabel: { en: "Law office", fa: "دفتر حقوقی" },
    stack: ["Next.js", "RTL", "Bookings"],
    image: "/images/work-lawfirm.webp",
    live: "https://lawfirm-psi-one.vercel.app",
  },
  {
    slug: "amin-portfolio",
    index: "05",
    title: { en: "Amin Mohammdzadeh", fa: "امین محمدزاده" },
    summary: {
      en: "Frontend portfolio: selected work and contact.",
      fa: "نمونه‌کار فرانت‌اند: کارهای منتخب و راه ارتباط.",
    },
    category: "web",
    categoryLabel: { en: "Portfolio", fa: "نمونه‌کار شخصی" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-amin-portfolio.webp",
    live: "https://amin-portfolio-wine.vercel.app/",
  },
  {
    slug: "amin-shop",
    index: "06",
    title: { en: "Amin Shop", fa: "فروشگاه امین" },
    summary: {
      en: "Chargers, cables, cases and audio, all original.",
      fa: "شارژر، کابل، قاب و صدا؛ همه اصل.",
    },
    category: "web",
    categoryLabel: { en: "Accessories store", fa: "فروشگاه لوازم جانبی" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-amin.webp",
    live: "https://amin-shop.vercel.app/",
  },
  {
    slug: "mahoor-cafe",
    index: "07",
    title: { en: "Mahoor Coffee", fa: "کافه ماهور" },
    summary: {
      en: "A specialty-coffee page inside the same portfolio.",
      fa: "صفحهٔ قهوهٔ تخصصی، داخل همان نمونه‌کار.",
    },
    category: "web",
    categoryLabel: { en: "Café site", fa: "سایت کافه" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-amin-cafe.webp",
    live: "https://amin-portfolio-wine.vercel.app/cafe",
  },
  {
    slug: "elora-beauty",
    index: "08",
    title: { en: "Elora Beauty", fa: "الورا بیوتی" },
    summary: {
      en: "Salon services, prices and online booking.",
      fa: "خدمات سالن، تعرفه و رزرو آنلاین.",
    },
    category: "web",
    categoryLabel: { en: "Beauty salon", fa: "سالن زیبایی" },
    stack: ["Next.js", "RTL", "Bookings"],
    image: "/images/work-elora.webp",
    live: "https://elora-beauty-beryl.vercel.app/",
  },
  {
    slug: "elvar",
    index: "09",
    title: { en: "ÉLVAR", fa: "الوار" },
    summary: {
      en: "Fine dining: live fire, dry-aged cuts, a short menu.",
      fa: "رستوران فاخر: آتش زنده، برش‌های خشک‌شده و منوی کوتاه.",
    },
    category: "web",
    categoryLabel: { en: "Restaurant", fa: "رستوران" },
    stack: ["Next.js"],
    image: "/images/work-elvar.webp",
    live: "https://elvar-eta.vercel.app/elvar",
  },
  {
    slug: "nova-clinic",
    index: "10",
    title: { en: "Nova Clinic", fa: "کلینیک نووا" },
    summary: {
      en: "Multi-specialty clinic with online appointments.",
      fa: "کلینیک چندتخصصی با نوبت‌دهی آنلاین.",
    },
    category: "web",
    categoryLabel: { en: "Clinic", fa: "کلینیک" },
    stack: ["Next.js", "RTL", "Bookings"],
    image: "/images/work-nova.webp",
    live: "https://nova-medical-nu.vercel.app/",
  },
  {
    slug: "mahdieh-kargar",
    index: "11",
    title: { en: "Mahdieh Kargar", fa: "مهدیه کارگر" },
    summary: {
      en: "Personal site: work, notes and contact.",
      fa: "سایت شخصی: کارها، یادداشت‌ها و راه ارتباط.",
    },
    category: "web",
    categoryLabel: { en: "Portfolio", fa: "نمونه‌کار شخصی" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-mahdieh.webp",
    live: "https://mahdiehkargar.ir",
  },
  {
    slug: "lilou-gallery",
    index: "12",
    title: { en: "Lilou Gallery", fa: "لیلـو گالری" },
    summary: {
      en: "Shawls, bags and shoes in a quiet gallery.",
      fa: "شال، کیف و کفش در یک گالری آرام.",
    },
    category: "web",
    categoryLabel: { en: "Fashion gallery", fa: "گالری پوشاک" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-lilou.webp",
    live: "https://lilou-gallery.vercel.app/",
  },
  {
    slug: "labkhand-dental",
    index: "13",
    title: { en: "Labkhand Dental", fa: "کلینیک دندان‌پزشکی لبخند" },
    summary: {
      en: "Implants, orthodontics and cosmetic dentistry.",
      fa: "ایمپلنت، ارتودنسی و دندان‌پزشکی زیبایی.",
    },
    category: "web",
    categoryLabel: { en: "Dental clinic", fa: "کلینیک دندان‌پزشکی" },
    stack: ["Next.js", "RTL", "Bookings"],
    image: "/images/work-clinic.webp",
    live: "https://clinic-nine-chi.vercel.app/",
  },
  {
    slug: "nima-taghavi",
    index: "14",
    title: { en: "Nima Taghavi", fa: "نیما تقوی" },
    summary: {
      en: "Frontend developer portfolio with notes.",
      fa: "نمونه‌کار توسعه‌دهندهٔ فرانت‌اند همراه یادداشت‌ها.",
    },
    category: "web",
    categoryLabel: { en: "Portfolio", fa: "نمونه‌کار شخصی" },
    stack: ["Next.js"],
    image: "/images/work-nima.webp",
    live: "https://nimataghavi.ir/",
  },
  {
    slug: "attarichi",
    index: "15",
    title: { en: "Attarichi", fa: "عطاری چی" },
    summary: {
      en: "Herbs, spices and traditional remedies.",
      fa: "گیاهان دارویی، ادویه و عرقیات.",
    },
    category: "web",
    categoryLabel: { en: "Herbal shop", fa: "فروشگاه گیاهی" },
    stack: ["Web", "RTL"],
    image: "/images/work-attarichi.webp",
    live: "https://attarichi.ir/",
  },
  {
    slug: "nab-tesla",
    index: "16",
    title: { en: "Nab Tesla", fa: "ناب تسلا" },
    summary: {
      en: "Web design and SEO studio in Ardabil.",
      fa: "استودیوی طراحی سایت و سئو در اردبیل.",
    },
    category: "web",
    categoryLabel: { en: "Agency", fa: "آژانس دیجیتال" },
    stack: ["Web", "RTL"],
    image: "/images/work-ardup.webp",
    live: "https://ardup.ir/",
  },
  {
    slug: "hadi-nemati",
    index: "17",
    title: { en: "Hadi Nemati", fa: "هادی نعمتی" },
    summary: {
      en: "A minimal frontend portfolio.",
      fa: "نمونه‌کار مینیمال فرانت‌اند.",
    },
    category: "web",
    categoryLabel: { en: "Portfolio", fa: "نمونه‌کار شخصی" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-hadi-nemati.webp",
    live: "https://hadinemati.ir/",
  },
  {
    slug: "hadi-digital",
    index: "18",
    title: { en: "Hadi Digital", fa: "هادی دیجیتال" },
    summary: {
      en: "Gadgets, audio and laptops with warranty.",
      fa: "گجت، صدا و لپ‌تاپ با گارانتی.",
    },
    category: "web",
    categoryLabel: { en: "Gadget store", fa: "فروشگاه گجت" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-hadi-digital.webp",
    live: "https://hadi-digital.ir/",
  },
  {
    slug: "cafe-yar",
    index: "19",
    title: { en: "Cafe Yar", fa: "کافه‌یار" },
    summary: {
      en: "Online café menu with dine-in and takeaway.",
      fa: "منوی آنلاین کافه با سفارش حضوری و بیرون‌بر.",
    },
    category: "tools",
    categoryLabel: { en: "Café menu", fa: "منوی کافه" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-menu.webp",
    live: "https://menu-online-fawn.vercel.app/",
  },
  {
    slug: "arman-dental",
    index: "20",
    title: { en: "Arman Dental", fa: "دندان‌پزشکی آرمان" },
    summary: {
      en: "Implant, veneer and invisible orthodontics.",
      fa: "ایمپلنت، لمینت و ارتودنسی نامرئی.",
    },
    category: "web",
    categoryLabel: { en: "Dental clinic", fa: "کلینیک دندان‌پزشکی" },
    stack: ["Next.js", "RTL", "Bookings"],
    image: "/images/work-arman.webp",
    live: "https://arman-dental-six.vercel.app/",
  },
  {
    slug: "lumina-shop",
    index: "21",
    title: { en: "Lumina Shop", fa: "لومینا شاپ" },
    summary: {
      en: "A shop concept, second variant.",
      fa: "یک کانسپت فروشگاه، نسخهٔ دوم.",
    },
    category: "web",
    categoryLabel: { en: "Online store", fa: "فروشگاه آنلاین" },
    stack: ["Next.js", "RTL"],
    image: "/images/work-lumina.webp",
    live: "https://lumina-shop-phi.vercel.app/?v=2",
  },
];
