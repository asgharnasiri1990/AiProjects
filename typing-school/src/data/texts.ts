/**
 * Curated passages for the speed test, in both languages. Each is long enough
 * for a minute at a fast pace (roughly 500 characters), and written for this
 * project rather than copied from anywhere.
 */

export type SpeedText = {
  id: string;
  title: string;
  body: string;
};

export const TEXTS_EN: SpeedText[] = [
  {
    id: "morning",
    title: "My morning routine",
    body:
      "My alarm goes off at six, and for a minute I argue with it. Then I open the window, let the cold air in, and put the kettle on. While the water heats, I write down the three things I want to finish today. Nothing more than three, because a list of ten is just a wish. By seven I have had tea, read two pages of a book, and answered nothing. That quiet hour is the only part of the day that is completely mine, and I have learned to protect it.",
  },
  {
    id: "language",
    title: "Learning a language",
    body:
      "The first month of a new language is a strange kind of progress. You can greet someone, order food, and read a sign, yet a normal conversation still sounds like weather. The trick is not to study harder but to talk sooner. Make mistakes in front of people who will correct you kindly, and keep a small notebook of the sentences you actually needed and did not have. Vocabulary learned for a real moment stays; vocabulary learned for a test leaves by Friday.",
  },
  {
    id: "solar",
    title: "Solar energy",
    body:
      "A solar panel is a quiet machine. It has no moving parts, makes no sound, and asks for nothing except light. On a clear day a roof can produce more electricity than the family below it uses, and the extra flows back into the grid. The difficulty is not the panel but the timing: the sun is generous at noon and gone by dinner. Batteries solve part of it, and better planning solves the rest. Every year the panels get cheaper and the math gets easier.",
  },
  {
    id: "environment",
    title: "The environment",
    body:
      "Most environmental decisions are local before they are global. A city that plants trees along its streets is cooler in summer, quieter in traffic, and easier to walk. A shop that sells loose goods in refillable jars produces less waste than one that wraps everything twice. These choices add up slowly, which is why they are easy to ignore and hard to replace. The planet does not need a perfect year from one person; it needs an ordinary habit from millions.",
  },
  {
    id: "bicycle",
    title: "Bicycles",
    body:
      "The bicycle is the most efficient machine a person can own. It turns breakfast into distance with almost nothing lost in between, and it parks in a hallway. In a city, a bicycle is often faster than a car for trips under five kilometres, because it ignores traffic and never looks for parking. The catch is the road: a painted line is not a safe lane. Where cities build real space for bicycles, people appear on them, and the streets grow calmer for everyone else too.",
  },
  {
    id: "stars",
    title: "The night sky",
    body:
      "Look up long enough and the sky becomes a calendar. The same stars return each season, a little earlier every week, and the moon keeps its own schedule. Long before writing, people used that order to plan planting and travel. Today most of us see a dozen stars and a glow, because our lights are brighter than the ones overhead. A short drive away from town, the difference is startling: the same sky that looked empty is full.",
  },
];

export const TEXTS_FA: SpeedText[] = [
  {
    id: "morning-fa",
    title: "صبح من",
    body:
      "ساعت شش زنگ می‌زند و من یک دقیقه با آن کشمکش می‌کنم. بعد پنجره را باز می‌کنم، می‌گذارم هوای سرد بیاید و کتری را روی گاز می‌گذارم. تا آب گرم شود، سه کاری را که امروز می‌خواهم تمام کنم می‌نویسم. بیشتر از سه تا نه، چون فهرست ده‌تایی فقط یک آرزوست. تا هفت، چای خورده‌ام، دو صفحه کتاب خوانده‌ام و به هیچ پیامی جواب نداده‌ام. همان یک ساعت آرام، تنها بخشی از روز است که کامل مال خودم است.",
  },
  {
    id: "language-fa",
    title: "یادگیری زبان",
    body:
      "ماه اول یک زبان تازه، پیشرفت عجیبی است. می‌توانی سلام کنی، غذا سفارش بدهی و یک تابلوی خیابان را بخوانی، ولی گفت‌وگوی معمولی هنوز شبیه سر و صداست. راه‌حل این نیست که سخت‌تر درس بخوانی؛ این است که زودتر حرف بزنی. جلوی کسانی اشتباه کن که مهربان اصلاح می‌کنند، و جمله‌هایی را که واقعاً لازم داشتی و نداشتی در دفترچه‌ای کوچک بنویس. واژه‌ای که برای یک لحظهٔ واقعی یاد گرفته باشی می‌ماند.",
  },
  {
    id: "solar-fa",
    title: "انرژی خورشیدی",
    body:
      "پنل خورشیدی ماشین ساکتی است. هیچ قطعهٔ متحرکی ندارد، صدا تولید نمی‌کند و چیزی جز نور نمی‌خواهد. در یک روز آفتابی، پشت‌بام خانه می‌تواند بیشتر از مصرف همان خانواده برق بسازد و اضافه‌اش به شبکه برگردد. سختی کار خود پنل نیست، زمان‌بندی است: خورشید ظهر سخاوتمند است و شب رفته. باتری بخشی را حل می‌کند و برنامه‌ریزی بهتر بقیه را. هر سال پنل‌ها ارزان‌تر می‌شوند.",
  },
  {
    id: "environment-fa",
    title: "محیط زیست",
    body:
      "بیشتر تصمیم‌های محیط‌زیستی پیش از آن که جهانی باشند، محلی‌اند. شهری که در خیابان‌هایش درخت می‌کارد، تابستان خنک‌تر، ترافیک آرام‌تر و پیاده‌روی آسان‌تری دارد. فروشگاهی که کالا را در ظرف قابل برگشت می‌فروشد، زبالهٔ کمتری از فروشگاهی تولید می‌کند که همه‌چیز را دو لایه می‌پیچد. این انتخاب‌ها آرام جمع می‌شوند؛ به همین دلیل آسان نادیده گرفته می‌شوند. زمین به یک سال بی‌نقص از یک نفر نیاز ندارد.",
  },
  {
    id: "bicycle-fa",
    title: "دوچرخه",
    body:
      "دوچرخه کارآمدترین ماشینی است که یک نفر می‌تواند داشته باشد. صبحانه را به مسافت تبدیل می‌کند و تقریباً چیزی در این میانه هدر نمی‌رود. در شهر، برای سفرهای زیر پنج کیلومتر اغلب از ماشین سریع‌تر است، چون ترافیک را دور می‌زند و دنبال پارکینگ نمی‌گردد. تنها مشکل، جاده است: یک خط رنگ‌شده مسیر امن نیست. هر جا شهر برای دوچرخه فضای واقعی ساخته، آدم‌ها روی آن پیدا شده‌اند و خیابان برای بقیه هم آرام‌تر شده است.",
  },
  {
    id: "stars-fa",
    title: "آسمان شب",
    body:
      "به آسمان که طولانی نگاه کنی، به تقویم تبدیل می‌شود. همان ستاره‌ها هر فصل برمی‌گردند، هر هفته کمی زودتر، و ماه برنامهٔ خودش را دارد. خیلی پیش از نوشتن، آدم‌ها از همین نظم برای کاشتن و سفر کردن استفاده می‌کردند. امروز بیشتر ما دوازده ستاره و یک هاله می‌بینیم، چون چراغ‌های ما از چراغ‌های بالای سرمان روشن‌ترند. کمی دور شدن از شهر تفاوت را نشان می‌دهد: همان آسمانی که خالی به نظر می‌رسید، پر است.",
  },
];
