import type { Localized } from "@/lib/i18n";

export interface Strength {
  title: Localized;
  body: Localized;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Member {
  slug: string;
  name: Localized;
  role: Localized;
  tagline: Localized;
  bio: Localized;
  expertise: Localized[];
  strengths: Strength[];
  stack: string[];
  location: Localized;
  /** The member's own portfolio. */
  portfolio: string;
  socials: SocialLink[];
  /** Local portrait. Falls back to a monogram when omitted. */
  photo?: string;
}

export const team = {
  name: { fa: "آرتا کد", en: "ARTA CODE" },
  studio: {
    fa: "تیم طراحی و برنامه‌نویسی وب",
    en: "Web design & development team",
  },
  location: { fa: "اردبیل، ایران", en: "Ardabil, Iran" },
  /** The public contact used across the site. */
  contact: {
    label: { fa: "تلگرام", en: "Telegram" },
    display: "@Amirm_afzal2",
    href: "https://t.me/Amirm_afzal2",
    /** Published on the team lead's portfolio; used by the contact form. */
    email: "amirrrez70@gmail.com",
  },
  socials: [
    { label: "Telegram", href: "https://t.me/Amirm_afzal2" },
    { label: "GitHub", href: "https://github.com/AmirmAfzal" },
    { label: "X", href: "https://x.com/amirm_afzal" },
  ] satisfies SocialLink[],
};

/**
 * The real roster, based on team-site-mu.vercel.app. Portfolios point to each
 * member's own site; contact links are the ones they publish there.
 */
export const members: Member[] = [
  {
    slug: "amirreza",
    name: { fa: "امیررضا محمدی افضل", en: "Amirreza M. Afzal" },
    role: { fa: "سرپرست تیم", en: "Team lead" },
    tagline: {
      fa: "فول‌استک؛ فروشگاه، ربات و پرداخت.",
      en: "Full-stack: stores, bots and payments.",
    },
    bio: {
      fa: "امیررضا فروشگاه‌های اینترنتی، ربات‌های تلگرام و اتصال درگاه پرداخت را از صفر می‌سازد و مسیر فنی پروژه‌ها را هماهنگ می‌کند. تمرکزش روی تحویل کامل است: از معماری تا لحظهٔ انتشار.",
      en: "Amirreza builds online stores, Telegram bots and payment integrations from scratch, and keeps the technical direction of each project aligned. His focus is end-to-end delivery: from architecture to launch.",
    },
    expertise: [
      { fa: "فول‌استک", en: "Full-stack" },
      { fa: "فروشگاه اینترنتی", en: "E-commerce" },
      { fa: "ربات تلگرام", en: "Telegram bots" },
    ],
    strengths: [
      {
        title: { fa: "معماری فول‌استک", en: "Full-stack architecture" },
        body: {
          fa: "لایهٔ داده، API و رابط را یک‌جا طراحی می‌کند تا پروژه از روز اول منسجم باشد.",
          en: "Designs data, API and interface together so the project stays coherent from day one.",
        },
      },
      {
        title: { fa: "فروشگاه و پرداخت", en: "Stores & payments" },
        body: {
          fa: "سبد خرید، سفارش و درگاه پرداخت را با جزئیات واقعی کسب‌وکار پیاده می‌کند.",
          en: "Implements carts, orders and payment gateways around how the business actually works.",
        },
      },
      {
        title: { fa: "هدایت تحویل", en: "Delivery leadership" },
        body: {
          fa: "مسیر پروژه را روشن نگه می‌دارد و تصمیم‌های فنی را به زبان ساده توضیح می‌دهد.",
          en: "Keeps the project path clear and explains technical decisions in plain language.",
        },
      },
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "NestJS",
      "MongoDB",
      "PostgreSQL",
      "Telegram bots",
      "Zarinpal",
    ],
    location: { fa: "اردبیل", en: "Ardabil" },
    portfolio: "https://amirm.me",
    socials: [
      { label: "Telegram", href: "https://t.me/Amirm_afzal2" },
      { label: "GitHub", href: "https://github.com/AmirmAfzal" },
      { label: "X", href: "https://x.com/amirm_afzal" },
    ],
    photo: "/images/team/amir.jpg",
  },
  {
    slug: "hadi",
    name: { fa: "هادی نعمتی", en: "Hadi Nemati" },
    role: { fa: "توسعه‌دهندهٔ فرانت‌اند", en: "Front-end developer" },
    tagline: {
      fa: "رابط‌های سریع با حرکت‌های درست.",
      en: "Fast interfaces with motion that makes sense.",
    },
    bio: {
      fa: "هادی رابط‌های فروشگاه و منوی آنلاین را با تمرکز روی سرعت، تعامل و جزئیات حرکت می‌سازد. برایش مهم است که صفحه روی گوشی هم همان‌قدر روان باشد که روی دسکتاپ.",
      en: "Hadi builds storefront and digital-menu interfaces with a focus on speed, interaction and motion details. For him, the page should feel just as smooth on a phone as on a desktop.",
    },
    expertise: [
      { fa: "فرانت‌اند", en: "Front-end" },
      { fa: "تعامل و انیمیشن", en: "Interaction & motion" },
      { fa: "تست رابط", en: "UI testing" },
    ],
    strengths: [
      {
        title: { fa: "پیاده‌سازی رابط", en: "Interface implementation" },
        body: {
          fa: "طرح را بدون افت کیفیت به کامپوننت‌های تمیز و قابل نگهداری تبدیل می‌کند.",
          en: "Turns designs into clean, maintainable components without losing the details.",
        },
      },
      {
        title: { fa: "حرکت و تعامل", en: "Motion & interaction" },
        body: {
          fa: "انیمیشن را جایی اضافه می‌کند که به فهم رابط کمک کند، نه اینکه حواس را پرت کند.",
          en: "Adds motion where it helps the interface make sense, never where it distracts.",
        },
      },
      {
        title: { fa: "تست مرورگر", en: "Browser testing" },
        body: {
          fa: "با Vitest و Playwright رفتار واقعی رابط را قبل از تحویل بررسی می‌کند.",
          en: "Uses Vitest and Playwright to check real interface behavior before handover.",
        },
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Framer Motion",
      "shadcn/ui",
      "Vitest",
      "Playwright",
      "PostgreSQL",
    ],
    location: { fa: "اردبیل", en: "Ardabil" },
    portfolio: "https://hadinemati.ir",
    socials: [
      { label: "GitHub", href: "https://github.com/hadinmt85" },
      { label: "Telegram", href: "https://t.me/hadinmt85" },
      { label: "Instagram", href: "https://instagram.com/hadi_nmt8" },
    ],
    photo: "/images/team/hadi.jpg",
  },
  {
    slug: "asghar",
    name: { fa: "اصغر نصیری", en: "Asghar Nasiri" },
    role: {
      fa: "فرانت‌اند و طراحی رابط کاربری",
      en: "Front-end developer & UI designer",
    },
    tagline: {
      fa: "تایپوگرافی فارسی، رابط دقیق.",
      en: "Persian typography, precise interfaces.",
    },
    bio: {
      fa: "اصغر بین فیگما و کد پل می‌زند: رابط را طراحی می‌کند و همان را با دقت پیاده می‌کند. تایپوگرافی فارسی، دسترس‌پذیری و سیستم‌های طراحی وسواس اصلی‌اش هستند.",
      en: "Asghar bridges Figma and code: he designs the interface and implements it with care. Persian typography, accessibility and design systems are his main obsessions.",
    },
    expertise: [
      { fa: "طراحی رابط", en: "UI design" },
      { fa: "تایپوگرافی RTL", en: "RTL typography" },
      { fa: "دسترس‌پذیری", en: "Accessibility" },
    ],
    strengths: [
      {
        title: { fa: "سیستم طراحی", en: "Design systems" },
        body: {
          fa: "کامپوننت‌ها و توکن‌ها را طوری می‌سازد که طراحی و کد یک زبان مشترک داشته باشند.",
          en: "Builds components and tokens so design and code share one language.",
        },
      },
      {
        title: { fa: "تایپوگرافی فارسی", en: "Persian typography" },
        body: {
          fa: "ریتم متن، فاصله‌ها و اعداد فارسی را در رابط جدی می‌گیرد.",
          en: "Takes text rhythm, spacing and Persian numerals seriously in the interface.",
        },
      },
      {
        title: { fa: "دسترس‌پذیری", en: "Accessibility" },
        body: {
          fa: "رابط را با کیبورد و اسکرین‌ریدر هم قابل استفاده می‌کند، نه فقط با ماوس.",
          en: "Makes the interface usable with a keyboard and a screen reader, not just a mouse.",
        },
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Figma",
      "RTL typography",
      "Design systems",
      "Accessibility",
    ],
    location: { fa: "اردبیل", en: "Ardabil" },
    portfolio: "https://asgharnasiri.vercel.app",
    socials: [
      { label: "GitHub", href: "https://github.com/asgharnasiri1990" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/asgharnasiri" },
      { label: "Instagram", href: "https://www.instagram.com/asghar.nasiri" },
    ],
    photo: "/images/team/asghar.jpg",
  },
  {
    slug: "mahdieh",
    name: { fa: "مهدیه کارگر", en: "Mahdieh Kargar" },
    role: { fa: "توسعه‌دهندهٔ فرانت‌اند", en: "Front-end developer" },
    tagline: {
      fa: "رابط تمیز روی هر اندازه صفحه.",
      en: "Clean layouts at every screen size.",
    },
    bio: {
      fa: "مهدیه رابط‌ها را از حالت طراحی به کد قابل استفاده تبدیل می‌کند و روی جزئیات موبایل و اتصال درست به API تمرکز دارد. کارش با یک صفحهٔ قشنگ تمام نمی‌شود؛ باید در استفادهٔ واقعی هم درست کار کند.",
      en: "Mahdieh turns designs into usable code, focusing on mobile details and clean API integration. Her work doesn't stop at a nice-looking page; it has to hold up in real use.",
    },
    expertise: [
      { fa: "فرانت‌اند", en: "Front-end" },
      { fa: "طراحی ریسپانسیو", en: "Responsive design" },
      { fa: "اتصال API", en: "API integration" },
    ],
    strengths: [
      {
        title: { fa: "ریسپانسیو", en: "Responsive layouts" },
        body: {
          fa: "رابط را از گوشی کوچک تا نمایشگر بزرگ بدون شکستن می‌چیند.",
          en: "Lays out the interface from small phones to large screens without breaking.",
        },
      },
      {
        title: { fa: "اتصال به API", en: "API integration" },
        body: {
          fa: "داده‌های واقعی را با حالت‌های بارگذاری و خطا به رابط وصل می‌کند.",
          en: "Connects real data to the interface, including loading and error states.",
        },
      },
      {
        title: { fa: "جزئیات رابط", en: "Interface details" },
        body: {
          fa: "به فاصله‌ها، حالت‌های hover و رفتار فرم‌ها تا آخرین قدم توجه می‌کند.",
          en: "Pays attention to spacing, hover states and form behavior down to the last step.",
        },
      },
    ],
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind",
      "Node.js",
    ],
    location: { fa: "اردبیل", en: "Ardabil" },
    portfolio: "https://mahdiehkargar.ir",
    socials: [
      { label: "GitHub", href: "https://github.com/mahdiiehka" },
      { label: "Telegram", href: "https://t.me/Mahdiieh_ka" },
      { label: "Instagram", href: "https://instagram.com/mahdiiehka_" },
    ],
    photo: "/images/team/mahdieh.jpg",
  },
  {
    slug: "amin",
    name: { fa: "امین محمدزاده", en: "Amin Mohammadzadeh" },
    role: { fa: "توسعه‌دهندهٔ وب", en: "Web developer" },
    tagline: {
      fa: "داده و رابط، کنار هم.",
      en: "Data and interface, working together.",
    },
    bio: {
      fa: "امین سمت سرور و داده را با رابط کاربری ترکیب می‌کند تا محصول از اول تا آخر یکپارچه باشد. با Prisma و PostgreSQL کار می‌کند و به تست و پایداری اهمیت می‌دهد.",
      en: "Amin combines server-side work and data with the interface so the product stays coherent end to end. He works with Prisma and PostgreSQL and cares about testing and stability.",
    },
    expertise: [
      { fa: "توسعهٔ وب", en: "Web development" },
      { fa: "بک‌اند", en: "Backend" },
      { fa: "مدل‌سازی داده", en: "Data modeling" },
    ],
    strengths: [
      {
        title: { fa: "مدل داده", en: "Data modeling" },
        body: {
          fa: "ساختار داده را بر اساس استفادهٔ واقعی می‌چیند، نه حدس.",
          en: "Shapes data around real usage rather than guesswork.",
        },
      },
      {
        title: { fa: "API", en: "APIs" },
        body: {
          fa: "قرارداد روشن بین فرانت‌اند و بک‌اند می‌سازد تا دو طرف بدون حدس کار کنند.",
          en: "Creates clear contracts between front end and back end so neither side has to guess.",
        },
      },
      {
        title: { fa: "یکپارچگی", en: "Integration" },
        body: {
          fa: "بخش‌های مختلف محصول را به هم وصل می‌کند و رفتار نهایی را تست می‌کند.",
          en: "Connects the different parts of the product and tests the final behavior.",
        },
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Jest",
    ],
    location: { fa: "اردبیل", en: "Ardabil" },
    portfolio: "https://amin-portfolio-wine.vercel.app",
    socials: [
      { label: "GitHub", href: "https://github.com/Aminsonic3" },
      { label: "Telegram", href: "https://t.me/Aminmo3" },
    ],
    photo: "/images/team/amin.jpg",
  },
  {
    slug: "nima",
    name: { fa: "نیما تقوی", en: "Nima Taghavi" },
    role: {
      fa: "فرانت‌اند و طراحی وب",
      en: "Front-end developer & web designer",
    },
    tagline: {
      fa: "از فیگما تا کد، بدون فاصله.",
      en: "From Figma to code, without the gap.",
    },
    bio: {
      fa: "نیما از ایده و طراحی شروع می‌کند و تا پیاده‌سازی نهایی همراه پروژه می‌ماند. رابط‌های فارسی، سایت‌های وردپرسی و جزئیات بصری حوزهٔ اصلی او هستند.",
      en: "Nima starts from the idea and design and stays through final implementation. Persian interfaces, WordPress sites and visual details are his main territory.",
    },
    expertise: [
      { fa: "فرانت‌اند", en: "Front-end" },
      { fa: "طراحی وب", en: "Web design" },
      { fa: "وردپرس", en: "WordPress" },
    ],
    strengths: [
      {
        title: { fa: "طراحی تا کد", en: "Design to code" },
        body: {
          fa: "طرح را مستقیم به رابط نهایی می‌رساند و در این مسیر جزئیات را از دست نمی‌دهد.",
          en: "Carries the design into the final interface without losing the details along the way.",
        },
      },
      {
        title: { fa: "وردپرس", en: "WordPress" },
        body: {
          fa: "سایت را طوری می‌سازد که مدیریت محتوا برای صاحب کسب‌وکار ساده باشد.",
          en: "Builds sites so content management stays simple for the business owner.",
        },
      },
      {
        title: { fa: "رابط فارسی", en: "Persian interfaces" },
        body: {
          fa: "به فرم درست متن، فاصله‌ها و ریتم صفحه در فارسی توجه می‌کند.",
          en: "Pays attention to correct text shaping, spacing and page rhythm in Persian.",
        },
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind",
      "shadcn/ui",
      "Figma",
      "WordPress",
    ],
    location: { fa: "اردبیل", en: "Ardabil" },
    portfolio: "https://nimataghavi.ir",
    socials: [
      { label: "GitHub", href: "https://github.com/NimaTaghavi7" },
      { label: "Telegram", href: "https://t.me/Ilawyovi" },
      { label: "Instagram", href: "https://instagram.com/NimaTaghavi.dev" },
    ],
  },
  {
    slug: "behnaz",
    name: { fa: "بهناز دیده‌ور", en: "Behnaz Didevar" },
    role: {
      fa: "طراح و برنامه‌نویس وب",
      en: "Web designer & developer",
    },
    tagline: {
      fa: "سایت مرتب، محتوای قابل مدیریت.",
      en: "Tidy sites with content you can manage.",
    },
    bio: {
      fa: "بهناز سایت‌های وردپرسی و جوملا را با ظاهری مرتب و ساختاری قابل مدیریت تحویل می‌دهد. برایش مهم است که صاحب سایت بعد از تحویل بتواند خودش محتوا را به‌روز کند.",
      en: "Behnaz delivers WordPress and Joomla sites with a tidy look and manageable structure. What matters to her is that the owner can update the content after handover.",
    },
    expertise: [
      { fa: "طراحی وب", en: "Web design" },
      { fa: "وردپرس و جوملا", en: "WordPress & Joomla" },
      { fa: "مدیریت محتوا", en: "Content management" },
    ],
    strengths: [
      {
        title: { fa: "وردپرس و جوملا", en: "WordPress & Joomla" },
        body: {
          fa: "سایت را با ساختار روشن و افزونه‌های لازم راه‌اندازی می‌کند.",
          en: "Sets up sites with a clear structure and the plugins the project actually needs.",
        },
      },
      {
        title: { fa: "محتوای قابل مدیریت", en: "Manageable content" },
        body: {
          fa: "محتوای سایت را طوری می‌چیند که به‌روزرسانی‌اش به developer نیاز نداشته باشد.",
          en: "Structures content so updating it doesn't require a developer.",
        },
      },
      {
        title: { fa: "پایه‌های فرانت‌اند", en: "Front-end foundations" },
        body: {
          fa: "با HTML، CSS و جاوااسکریپت جزئیات ظاهری را دقیق پیاده می‌کند.",
          en: "Implements visual details precisely with HTML, CSS and JavaScript.",
        },
      },
    ],
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Tailwind",
      "WordPress",
      "Joomla",
      "Git",
    ],
    location: { fa: "اردبیل", en: "Ardabil" },
    portfolio: "https://bd8564.github.io/portfolio-site/fa/",
    socials: [],
  },
];

export function getMember(slug: string): Member | undefined {
  return members.find((member) => member.slug === slug);
}

export function getNextMember(slug: string): Member {
  const index = members.findIndex((member) => member.slug === slug);
  return members[(index + 1) % members.length];
}

/** First and last name, so a four-part name still yields two letters. */
export function initials(member: Member): string {
  const parts = member.name.en.split(" ");
  const first = parts[0]?.charAt(0) ?? "";
  const last = parts[parts.length - 1]?.charAt(0) ?? "";
  return `${first}${last}`.toUpperCase();
}
