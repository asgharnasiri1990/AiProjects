import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));

/* ------------------------------------------------------------------ content */

const CATS = [
  { id: 'coffee',    fa: 'قهوه',    en: 'Coffee' },
  { id: 'tea',       fa: 'چای',     en: 'Tea' },
  { id: 'juice',     fa: 'آبمیوه',  en: 'Fresh Juice' },
  { id: 'smoothie',  fa: 'اسموتی',  en: 'Smoothies' },
  { id: 'dessert',   fa: 'دسر',     en: 'Desserts' },
  { id: 'breakfast', fa: 'صبحانه',  en: 'Breakfast' },
];

const ITEMS = [
  { cat: 'coffee', fa: 'اسپرسو', en: 'Espresso', desc: 'تک‌شات غلیظ با کِرِمای فندقی', price: 45000 },
  { cat: 'coffee', fa: 'آمریکانو', en: 'Americano', desc: 'اسپرسو و آب گرم، تلخی تمیز', price: 55000 },
  { cat: 'coffee', fa: 'لاته', en: 'Latte', desc: 'شیر بخارپز و لایه‌ی نازک فوم', price: 85000, badge: 'پرفروش' },
  { cat: 'coffee', fa: 'کاپوچینو', en: 'Cappuccino', desc: 'فوم غلیظ و پودر کاکائو', price: 80000 },
  { cat: 'coffee', fa: 'فلت‌وایت', en: 'Flat White', desc: 'اسپرسوی دوبل و شیر مخملی', price: 90000 },
  { cat: 'coffee', fa: 'موکا', en: 'Mocha', desc: 'شکلات تلخ، اسپرسو و شیر', price: 95000 },

  { cat: 'tea', fa: 'چای سیاه', en: 'Black Tea', desc: 'دم‌کردهٔ آهسته، همراه نبات', price: 35000 },
  { cat: 'tea', fa: 'چای سبز', en: 'Green Tea', desc: 'برگ سبز ژاپنی، لطیف و تازه', price: 40000 },
  { cat: 'tea', fa: 'دمنوش به‌لیمو', en: 'Verbena', desc: 'آرام‌بخش، با عسل کنار', price: 55000 },
  { cat: 'tea', fa: 'چای ماسالا', en: 'Masala Chai', desc: 'ادویهٔ گرم هندی با شیر', price: 75000, badge: 'گیاهی' },

  { cat: 'juice', fa: 'آب پرتقال', en: 'Orange', desc: 'پرتقال تازهٔ صبح، بدون شکر', price: 75000 },
  { cat: 'juice', fa: 'آب هویج', en: 'Carrot', desc: 'هویج و کمی زنجبیل', price: 65000 },
  { cat: 'juice', fa: 'لیموناد', en: 'Lemonade', desc: 'لیموی تازه و برگ نعنا', price: 60000 },

  { cat: 'smoothie', fa: 'اسموتی توت‌فرنگی', en: 'Strawberry', desc: 'توت‌فرنگی و ماست یونانی', price: 95000 },
  { cat: 'smoothie', fa: 'اسموتی انبه', en: 'Mango', desc: 'انبهٔ هندی و شیر نارگیل', price: 105000, badge: 'جدید' },
  { cat: 'smoothie', fa: 'موز و بادام‌زمینی', en: 'Banana PB', desc: 'موز رسیده و کرهٔ بادام‌زمینی', price: 110000 },

  { cat: 'dessert', fa: 'چیزکیک نیویورکی', en: 'Cheesecake', desc: 'بیسکویت کره و پنیر خامه‌ای', price: 120000 },
  { cat: 'dessert', fa: 'براونی شکلاتی', en: 'Brownie', desc: 'شکلات ۷۰٪ و مغز گردو', price: 95000 },
  { cat: 'dessert', fa: 'کروسان کره', en: 'Croissant', desc: 'لایه‌های کره، تازه از فر', price: 75000 },
  { cat: 'dessert', fa: 'تیرامیسو', en: 'Tiramisu', desc: 'قهوه، ماسکارپونه و کاکائو', price: 130000 },

  { cat: 'breakfast', fa: 'املت قارچ', en: 'Omelette', desc: 'سه تخم‌مرغ و قارچ سوتی', price: 145000 },
  { cat: 'breakfast', fa: 'تست آووکادو', en: 'Avocado Toast', desc: 'نان خمیرمایه و تخم‌مرغ آب‌پز', price: 165000 },
  { cat: 'breakfast', fa: 'پنکیک', en: 'Pancakes', desc: 'شربت افرا و کرهٔ نمکی', price: 135000 },
  { cat: 'breakfast', fa: 'صبحانهٔ ایرانی', en: 'Persian Plate', desc: 'پنیر، گردو، عسل و نان سنگک', price: 195000 },
];

/* photos: curated placeholders, assigned round-robin inside each category */
const PHOTOS = existsSync(join(HERE, 'photos.json'))
  ? JSON.parse(readFileSync(join(HERE, 'photos.json'), 'utf8'))
  : {};

const seen = {};
for (const it of ITEMS) {
  const list = PHOTOS[it.cat] || [];
  if (!list.length) continue;
  const n = (seen[it.cat] = (seen[it.cat] ?? -1) + 1);
  it.photo = list[n % list.length];
}
const HERO = PHOTOS.hero?.[0] ?? null;

const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const faNum = (n) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬').replace(/\d/g, (d) => FA_DIGITS[+d]);

/* ------------------------------------------------------------------- themes */

const THEMES = [
  {
    file: '01-warm-cozy',
    name: 'Warm & cozy',
    note: 'کاغذ کرم، قهوه‌ای اسپرسو، سرتیتر سریف — کارت‌های عکس‌دار',
    layout: 'grid',
    bg: '#F7F1E6',
    surface: '#FFFBF3',
    ink: '#3B2A20',
    muted: '#8A7767',
    accent: '#B4552D',
    accent2: '#6E7A4F',
    line: '#DCCFBC',
    radius: '18px',
    pill: '999px',
    display: `'Playfair Display', Georgia, 'Times New Roman', serif`,
    grain: '.45',
    heroH: '230px',
    h1Size: 'clamp(34px, 6vw, 46px)',
    h1Weight: '600',
    sectionSize: '26px',
    extras: `
.hero-media{background:
  radial-gradient(90% 120% at 15% 0%, #C98D6B 0%, transparent 55%),
  radial-gradient(80% 100% at 85% 20%, #6E7A4F 0%, transparent 60%),
  linear-gradient(140deg, #D9C4A6, #A9733F);}
.cat.is-active{background:var(--ink);color:#FFFBF3;border-color:var(--ink)}
.cat.is-active span{color:#D9C4A6}
.item{box-shadow:0 1px 0 rgba(59,42,32,.06), 0 10px 24px -18px rgba(59,42,32,.5)}
.badge{background:color-mix(in srgb, var(--accent) 14%, transparent);color:var(--accent)}
.hero-inner h1{letter-spacing:.01em}
.thumb{filter:saturate(.9)}
`,
  },
  {
    file: '02-modern-minimal',
    name: 'Modern minimal',
    note: 'سفید شکسته، تایپوگرافی درشت، یک لهجهٔ سبز خزه‌ای',
    layout: 'grid',
    bg: '#FAFAF8',
    surface: '#FFFFFF',
    ink: '#111111',
    muted: '#7A7A75',
    accent: '#4F6B3A',
    accent2: '#111111',
    line: '#E4E4DE',
    radius: '6px',
    pill: '999px',
    display: `'Inter', 'Segoe UI', system-ui, sans-serif`,
    grain: '0',
    heroH: '190px',
    h1Size: 'clamp(40px, 9vw, 68px)',
    h1Weight: '700',
    sectionSize: '20px',
    extras: `
.hero-media{background:
  radial-gradient(70% 140% at 50% 0%, #E9EFE3 0%, transparent 70%),
  linear-gradient(120deg, #F1F3EC, #DDE3D4);}
.hero-inner{text-align:start;align-items:flex-start}
.hero-inner h1{letter-spacing:-.045em;line-height:.95}
.hero-inner .sub{letter-spacing:.02em}
.cats{background:rgba(250,250,248,.86)}
.cat{border-color:transparent;background:#F1F1EC}
.cat.is-active{background:var(--ink);color:#fff}
.cat.is-active span{color:#B9B9B2}
.sec-head h2{font-weight:600;letter-spacing:-.02em}
.item{border-radius:6px}
.badge{background:#EDF2E7;color:#3F5730;border-radius:999px}
`,
  },
  {
    file: '03-dark-luxe',
    name: 'Dark & luxe',
    note: 'زغالی تیره، طلایی شامپاینی، ردیف‌های متنی با خط‌چین قیمت',
    layout: 'rows',
    bg: '#14100E',
    surface: '#1D1814',
    ink: '#F2EBE0',
    muted: '#9A8873',
    accent: '#C8A165',
    accent2: '#E8D6B6',
    line: '#2E2620',
    radius: '2px',
    pill: '2px',
    display: `'Playfair Display', Georgia, serif`,
    grain: '.5',
    heroH: '290px',
    h1Size: 'clamp(30px, 5.5vw, 42px)',
    h1Weight: '400',
    sectionSize: '24px',
    extras: `
.hero-media{background:
  radial-gradient(60% 90% at 50% 10%, #6B4A2A 0%, transparent 60%),
  radial-gradient(90% 120% at 15% 100%, #241A12 0%, transparent 60%),
  linear-gradient(160deg, #0F0C0A, #2A1D13);}
.hero-media::before{content:'';position:absolute;inset:0;z-index:1;
  background:linear-gradient(180deg,rgba(20,16,14,.15),rgba(20,16,14,.78))}
.hero-media .slot{z-index:2}
.thumb img{filter:brightness(.82) saturate(.85) contrast(1.06)}
.hero-media::after{content:'';position:absolute;inset:auto 0 0;height:1px;background:linear-gradient(90deg,transparent,#C8A165,transparent)}
.hero-inner h1{color:#EFE3CE;letter-spacing:.06em;text-transform:lowercase}
.hero-inner .kicker{color:var(--accent)}
.hero-inner .sub{color:var(--muted)}
.cat{border:1px solid var(--line);color:var(--muted)}
.cat.is-active{border-color:var(--accent);color:var(--accent)}
.cat.is-active span{color:var(--muted)}
.sec-head h2{color:#EFE3CE;letter-spacing:.04em}
.sec-head .rule{background:linear-gradient(90deg,var(--line),transparent)}
.thumb{border-radius:999px;border:1px solid #3A2F25}
.item{border-bottom:1px solid var(--line)}
.price{color:var(--accent);font-weight:600}
.badge{background:transparent;color:var(--accent);border:1px solid color-mix(in srgb,var(--accent) 45%,transparent)}
`,
  },
  {
    file: '04-editorial-print',
    name: 'Editorial print',
    note: 'منوی چاپی در دو ستون، بدون عکس، خط‌چین تا قیمت',
    layout: 'columns',
    bg: '#F5EFE1',
    surface: 'transparent',
    ink: '#1E1A16',
    muted: '#6B6255',
    accent: '#8A3B2A',
    accent2: '#1E1A16',
    line: '#C9BFA9',
    radius: '0px',
    pill: '0px',
    display: `'Playfair Display', Georgia, 'Times New Roman', serif`,
    grain: '.6',
    heroH: '210px',
    h1Size: 'clamp(32px, 6vw, 44px)',
    h1Weight: '500',
    sectionSize: '22px',
    extras: `
.hero-media{border:1px solid #B9AD93;margin:18px 20px 0;height:190px;background:
  radial-gradient(90% 120% at 20% 0%, #D8C7A6 0%, transparent 60%),
  linear-gradient(140deg, #E6DAC2, #BFAE8C);}
.hero-inner{text-align:center}
.hero-inner .kicker{letter-spacing:.28em;text-transform:uppercase;font-size:10px}
.hero-inner h1{letter-spacing:.02em}
.cats{background:rgba(245,239,225,.9)}
.cat{border:0;border-bottom:1px solid transparent;color:var(--muted);border-radius:0;padding:8px 10px}
.cat.is-active{color:var(--ink);border-bottom-color:var(--ink);background:transparent}
.sec-head h2{font-weight:500}
.sec-head .en{font-variant:small-caps;letter-spacing:.22em}
.sec-head .rule{background:repeating-linear-gradient(90deg,var(--line) 0 4px,transparent 4px 7px);height:1px}
.item{padding:10px 0;border-bottom:1px dotted #C9BFA9}
.item .thumb{display:none}
.item h3{font-weight:500}
.item p{font-style:italic}
.price{font-variant:small-caps;letter-spacing:.04em}
.badge{background:transparent;color:var(--accent);font-style:italic;padding:0;margin-inline-start:6px}
`,
  },
];

/* --------------------------------------------------------------- rendering */

const itemHTML = (it) => `
      <article class="item">
        <div class="thumb" aria-hidden="true">${it.photo ? `<img src="${it.photo}" alt="" loading="lazy">` : ''}</div>
        <div class="text">
          <h3>${it.fa}${it.badge ? `<span class="badge">${it.badge}</span>` : ''}<span class="en">${it.en}</span></h3>
          <p>${it.desc}</p>
        </div>
        <span class="leader" aria-hidden="true"></span>
        <div class="price">${faNum(it.price)}<small>تومان</small></div>
      </article>`;

const sectionHTML = (c) => {
  const items = ITEMS.filter((i) => i.cat === c.id);
  return `
    <section class="cat-section" id="${c.id}">
      <div class="sec-head">
        <h2>${c.fa}</h2>
        <span class="en">${c.en}</span>
        <span class="rule" aria-hidden="true"></span>
      </div>
      <div class="items">${items.map(itemHTML).join('')}
      </div>
    </section>`;
};

const css = (t) => `
:root{
  --bg:${t.bg}; --surface:${t.surface}; --ink:${t.ink}; --muted:${t.muted};
  --accent:${t.accent}; --accent2:${t.accent2}; --line:${t.line};
  --r:${t.radius}; --display:${t.display};
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);
  font-family:"Vazirmatn","Segoe UI",Tahoma,sans-serif;
  -webkit-font-smoothing:antialiased;line-height:1.65}
body::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;opacity:${t.grain};
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='.07'/%3E%3C/svg%3E")}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px;position:relative;z-index:1}

/* hero */
.hero{position:relative;z-index:1}
.hero-media{position:relative;height:${t.heroH};overflow:hidden}
.hero-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.hero-media img + .slot{display:none}
.hero-media .slot{position:absolute;inset:auto 0 12px 0;text-align:center;font-size:9px;
  letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.7);
  text-shadow:0 1px 8px rgba(0,0,0,.35)}
.hero-inner{display:flex;flex-direction:column;align-items:center;text-align:center;
  padding:26px 20px 30px}
.kicker{margin:0 0 6px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.hero-inner h1{margin:0;font-family:var(--display);font-size:${t.h1Size};font-weight:${t.h1Weight};line-height:1.1}
.hero-inner .sub{margin:8px 0 0;color:var(--muted);font-size:14px}

/* category nav */
.cats{position:sticky;top:0;z-index:20;border-top:1px solid var(--line);border-bottom:1px solid var(--line);
  background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(12px)}
.cats-inner{display:flex;gap:8px;overflow-x:auto;padding:12px 20px;max-width:1080px;margin:0 auto;
  scrollbar-width:none}
.cats-inner::-webkit-scrollbar{display:none}
.cat{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:1px;
  padding:7px 14px;border-radius:${t.pill};border:1px solid var(--line);
  color:var(--ink);text-decoration:none;font-size:14px;font-weight:600;line-height:1.4;
  transition:background .15s,color .15s,border-color .15s}
.cat span{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:500}

/* sections */
.cat-section{padding-top:8px;scroll-margin-top:74px}
.sec-head{display:flex;align-items:baseline;gap:12px;margin:38px 0 16px}
.sec-head h2{margin:0;font-family:var(--display);font-size:${t.sectionSize};font-weight:${t.h1Weight};line-height:1.3}
.sec-head .en{font-family:'Inter',sans-serif;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.sec-head .rule{flex:1;height:1px;background:var(--line)}

/* item base */
.item{position:relative;display:flex;gap:14px;break-inside:avoid}
.thumb{flex:0 0 auto;border:1px solid var(--line);overflow:hidden;
  background:
    radial-gradient(120% 100% at 22% 12%, color-mix(in srgb, var(--accent) 34%, transparent), transparent 62%),
    radial-gradient(90% 90% at 85% 85%, color-mix(in srgb, var(--accent2) 30%, transparent), transparent 60%),
    linear-gradient(150deg, var(--surface) 0%, var(--line) 100%)}
.thumb img{width:100%;height:100%;object-fit:cover;display:block}
.text{min-width:0;flex:0 1 auto}
.text h3{margin:0;font-size:15px;font-weight:700;display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.text h3 .en{font-family:'Inter',sans-serif;font-size:10px;font-weight:500;letter-spacing:.12em;
  text-transform:uppercase;color:var(--muted)}
.text p{margin:2px 0 0;font-size:12.5px;color:var(--muted);line-height:1.55}
.leader{flex:1 1 20px;align-self:center;border-bottom:1px dotted currentColor;opacity:.28;margin-top:6px}
.price{flex:0 0 auto;align-self:baseline;font-size:15px;font-weight:700;
  font-variant-numeric:tabular-nums;white-space:nowrap}
.price small{font-size:10px;font-weight:500;color:var(--muted);margin-inline-start:4px}
.badge{font-size:9.5px;font-weight:700;letter-spacing:.02em;padding:1px 7px;border-radius:999px;white-space:nowrap}

/* layout: grid */
.layout-grid .items{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:16px}
.layout-grid .item{flex-direction:column;gap:0;background:var(--surface);
  border:1px solid var(--line);border-radius:var(--r);overflow:hidden}
.layout-grid .thumb{width:100%;aspect-ratio:16/10;border:0;border-bottom:1px solid var(--line)}
.layout-grid .text{padding:13px 14px 0}
.layout-grid .leader{display:none}
.layout-grid .price{padding:10px 14px 14px;margin-top:auto;align-self:flex-start}

/* layout: rows */
.layout-rows .items{display:flex;flex-direction:column;gap:0}
.layout-rows .item{padding:15px 0;border-bottom:1px solid var(--line);align-items:center}
.layout-rows .thumb{width:56px;height:56px;border-radius:999px}
.layout-rows .text h3{font-weight:600}
.layout-rows .price{align-self:center}

/* layout: columns */
.layout-columns .items{column-count:2;column-gap:44px}
.layout-columns .item{padding:11px 0;border-bottom:1px solid var(--line)}
.layout-columns .text p{font-size:12px}

/* footer */
.foot{margin-top:60px;border-top:1px solid var(--line);padding:26px 0 40px;text-align:center;color:var(--muted);font-size:11px}
.foot .mark{font-family:var(--display);font-size:15px;color:var(--ink);letter-spacing:.18em;text-transform:lowercase;display:block;margin-bottom:6px}

@media (max-width:600px){
  .hero-media{height:170px}
  .hero-inner{padding:20px 16px 22px}
  .sec-head{margin:30px 0 14px}
  .layout-columns .items{column-count:1}
  .layout-grid .items{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}
  .layout-grid .text{padding:10px 11px 0}
  .layout-grid .price{padding:8px 11px 12px}
  .layout-rows .thumb{width:44px;height:44px}
  .text h3{font-size:14px}
  .text p{font-size:12px}
  .price{font-size:14px}
}
${t.extras}
`;

const page = (t) => `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>coffeMenu — ${t.name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet">
<style>${css(t)}</style>
</head>
<body class="layout-${t.layout}">

  <header class="hero">
    <div class="hero-media">${HERO ? `<img src="${HERO}" alt="">` : ''}<span class="slot">Hero image · جای تصویر</span></div>
    <div class="hero-inner">
      <p class="kicker">کافه · از ۱۳۹۲ <span class="en">Coffee &amp; Kitchen</span></p>
      <h1>coffeMenu</h1>
      <p class="sub">کافه‌منو — منوی امروز</p>
    </div>
  </header>

  <nav class="cats" aria-label="دسته‌بندی‌ها">
    <div class="cats-inner">
${CATS.map((c, i) => `      <a class="cat${i === 0 ? ' is-active' : ''}" href="#${c.id}">${c.fa}<span>${c.en}</span></a>`).join('\n')}
    </div>
  </nav>

  <main class="wrap">
${CATS.map(sectionHTML).join('\n')}
  </main>

  <footer class="wrap foot">
    <span class="mark">coffeMenu</span>
    نسخهٔ نمایشی · قیمت‌ها به تومان · تصاویر جای‌گذاری شده‌اند
  </footer>

  <script>
    const links = [...document.querySelectorAll('.cat')];
    const secs = links.map(a => document.querySelector(a.getAttribute('href')));
    const io = new IntersectionObserver((es) => {
      es.forEach(e => {
        if (!e.isIntersecting) return;
        const i = secs.indexOf(e.target);
        links.forEach((l, j) => l.classList.toggle('is-active', i === j));
      });
    }, { rootMargin: '-70px 0px -70% 0px' });
    secs.forEach(s => s && io.observe(s));
  </script>
</body>
</html>
`;

/* ------------------------------------------------------------- index board */

// Inline each page into the iframe so the board renders from file:// too,
// not just from a server that can resolve sibling files.
const attr = (html) => html.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const board = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>coffeMenu — four mockups</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@500;600&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;background:#EDEDE9;color:#14140F;
  font-family:'Inter','Vazirmatn',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.top{max-width:1180px;margin:0 auto;padding:56px 28px 8px}
.top h1{margin:0 0 8px;font-family:'Playfair Display',serif;font-size:44px;font-weight:600;letter-spacing:-.02em}
.top p{margin:0;color:#6B6B63;max-width:62ch;line-height:1.7;font-size:14.5px}
.top .tag{display:inline-block;margin-bottom:18px;font-size:10px;letter-spacing:.22em;
  text-transform:uppercase;color:#8A8A80;border:1px solid #D5D5CD;border-radius:999px;padding:5px 12px}
.switcher{position:sticky;top:0;z-index:5;display:flex;gap:8px;flex-wrap:wrap;
  max-width:1180px;margin:26px auto 0;padding:14px 28px;background:rgba(237,237,233,.94);
  backdrop-filter:blur(10px);border-bottom:1px solid #DBDBD3}
.switcher button{font:inherit;font-size:13px;font-weight:500;color:#56564E;background:#F7F7F3;
  border:1px solid #D9D9D1;border-radius:999px;padding:8px 15px;cursor:pointer;
  display:flex;gap:8px;align-items:center;transition:background .15s,color .15s,border-color .15s}
.switcher button b{font-family:'Playfair Display',serif;font-size:11px;color:#A9A9A0;font-weight:500}
.switcher button.on{background:#14140F;color:#F7F7F3;border-color:#14140F}
.switcher button.on b{color:#B7B7AC}
.board{display:none;max-width:1180px;margin:0 auto;padding:36px 28px 8px}
.board.is-on{display:block}
.board-head{display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:22px}
.board-head .num{font-family:'Playfair Display',serif;font-size:13px;color:#A3A399;letter-spacing:.1em;padding-bottom:6px}
.board-head h2{margin:0;font-family:'Playfair Display',serif;font-size:27px;font-weight:600;letter-spacing:-.01em}
.board-head p{margin:0;color:#6B6B63;font-size:13.5px;flex:1 1 340px;min-width:220px;line-height:1.6}
.board-head a{margin-inline-start:auto;font-size:12.5px;color:#14140F;text-decoration:none;
  border-bottom:1px solid #14140F;padding-bottom:2px;white-space:nowrap}
.swatches{display:flex;gap:6px;margin:0 0 22px}
.swatches i{width:26px;height:26px;border-radius:50%;border:1px solid rgba(0,0,0,.12);display:block}
.devices{display:flex;gap:44px;align-items:flex-start;flex-wrap:wrap}
figure{margin:0}
figcaption{margin-top:10px;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#9A9A91}
.phone-body{width:390px;height:844px;background:#0D0D0C;border-radius:46px;padding:11px;
  box-shadow:0 30px 60px -30px rgba(0,0,0,.55),0 0 0 1px #1F1F1D}
.phone-body iframe{width:100%;height:100%;border:0;border-radius:36px;background:#fff;display:block}
.laptop-body{width:1000px;background:#1A1A18;border-radius:16px 16px 4px 4px;padding:12px 12px 14px;
  box-shadow:0 30px 60px -34px rgba(0,0,0,.6)}
.laptop-body iframe{width:100%;height:625px;border:0;border-radius:6px;background:#fff;display:block}
.laptop-base{width:1000px;height:14px;background:linear-gradient(#232321,#171716);
  border-radius:0 0 14px 14px;margin-bottom:2px;position:relative}
.laptop-base::after{content:'';position:absolute;left:50%;top:0;transform:translateX(-50%);
  width:112px;height:5px;border-radius:0 0 8px 8px;background:#0E0E0D}
.note{max-width:1180px;margin:0 auto;padding:40px 28px 80px;color:#6B6B63;font-size:13px;line-height:1.8;
  border-top:1px solid #DBDBD3}
.note b{color:#14140F;font-weight:600}
@media(max-width:1100px){.laptop-body,.laptop-base{width:100%}.laptop-body iframe{height:52vw}}
</style>
</head>
<body>

<div class="top">
  <span class="tag">mockups · not the build</span>
  <h1>coffeMenu — four directions</h1>
  <p>One direction at a time. Switch with the buttons or the arrow keys — each board is one responsive page
     shown at phone and laptop size. Real Persian type, real Toman prices, hero image slot on top.</p>
</div>

<nav class="switcher" id="sw">
${THEMES.map((t, i) => `  <button type="button" data-i="${i}"><b>0${i + 1}</b>${t.name}</button>`).join('\n')}
</nav>

${THEMES.map((t, i) => `
<section class="board${i === 0 ? ' is-on' : ''}" data-i="${i}">
  <div class="board-head">
    <span class="num">0${i + 1}</span>
    <h2>${t.name}</h2>
    <p dir="rtl" style="text-align:right;font-family:'Vazirmatn',sans-serif">${t.note}</p>
    <a href="${t.file}.html" target="_blank" rel="noopener">open full page ↗</a>
  </div>
  <div class="swatches">
    ${[t.bg, t.ink, t.accent, t.accent2, t.line].map((c) => `<i style="background:${c}"></i>`).join('')}
  </div>
  <div class="devices">
    <figure>
      <div class="phone-body"><iframe srcdoc="${attr(page(t))}" title="${t.name} on phone"></iframe></div>
      <figcaption>Phone · 390 × 844</figcaption>
    </figure>
    <figure>
      <div class="laptop-body"><iframe srcdoc="${attr(page(t))}" title="${t.name} on laptop"></iframe></div>
      <div class="laptop-base"></div>
      <figcaption>Laptop · 1000 × 625</figcaption>
    </figure>
  </div>
</section>`).join('')}

<div class="note">
  <b>Photo slots:</b> every thumbnail and the hero band are CSS placeholders — real photos drop in without layout changes.
  <br><b>Fonts:</b> Vazirmatn (Persian) and Playfair/Inter (English), loaded from CDN; they fall back to Tahoma/Georgia offline.
  <br><b>Content:</b> 24 invented items across coffee, tea, juice, smoothies, desserts and breakfast — easily replaced.
</div>

<script>
  const btns = [...document.querySelectorAll('.switcher button')];
  const boards = [...document.querySelectorAll('.board')];
  let current = 0;

  function show(i) {
    current = (i + boards.length) % boards.length;
    btns.forEach((b, j) => b.classList.toggle('on', j === current));
    boards.forEach((s, j) => s.classList.toggle('is-on', j === current));
    history.replaceState(null, '', '#0' + (current + 1));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });

  const fromHash = parseInt(location.hash.replace('#', ''), 10);
  show(Number.isFinite(fromHash) && fromHash >= 1 && fromHash <= boards.length ? fromHash - 1 : 0);
</script>

</body>
</html>
`;

/* ------------------------------------------------------------------- write */

for (const t of THEMES) {
  writeFileSync(join(HERE, `${t.file}.html`), page(t), 'utf8');
}
writeFileSync(join(HERE, 'index.html'), board(), 'utf8');

console.log('wrote:', ['index.html', ...THEMES.map((t) => `${t.file}.html`)].join(', '));
console.log('items:', ITEMS.length, '| categories:', CATS.length);
