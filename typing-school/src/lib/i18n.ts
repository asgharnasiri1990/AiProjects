/** Two languages, one key set. `en` is the source of truth for the shape. */

export type Locale = "en" | "fa";

/** Cookie that carries the chosen language. Shared by server and client. */
export const LOCALE_COOKIE = "ts-locale";

const en = {
  brand: "typing-school",
  navLessons: "Lessons",
  navPractice: "Practice",
  navSpeed: "Speed test",
  navProgress: "Progress",
  startLesson1: "Start lesson 1",
  switchLocale: "فارسی",

  footerBlurb:
    "A twenty-five lesson touch-typing course. Learn the keys two at a time, keep your eyes on the screen, and let accuracy come before speed.",
  footerNote:
    "Progress is saved in this browser only. Photographs are CC-licensed placeholders, not the site's own.",

  homeEyebrow: "Touch typing, taught properly",
  homeTitle: "Stop looking at your keyboard.",
  homeIntro:
    "Twenty-five short lessons teach the whole keyboard two keys at a time. Each drill uses real words, the on-screen keyboard shows which finger to use, and your speed and accuracy update as you type.",
  homeCtaStart: "Start lesson 1",
  homeCtaTest: "Take the speed test",
  homeMeta: "No signup · progress saved in this browser · about five minutes a lesson",

  homeHowTitle: "How the course works",
  homeF1Title: "Two keys at a time",
  homeF1Body:
    "Every lesson adds one finger pair. You never meet the whole keyboard at once, so each reach gets a chance to become automatic.",
  homeF2Title: "Real words, from lesson one",
  homeF2Body:
    "Drills are built only from keys you have already learned, so early practice still reads like language instead of random letters.",
  homeF3Title: "The finger is shown",
  homeF3Body:
    "The keyboard lights the next key and colours it by finger. Look at the screen, not your hands — that is the habit the course builds.",

  homeFirstTitle: "Start at the home row",
  homeFirstSub: "The first six lessons, in order.",
  homeAllLessons: "All lessons →",

  homeKeysTitle: "Every key belongs to a finger",
  homeKeysBody:
    "The colours on the keyboard are the eight fingers. When a lesson asks for a key, the matching finger lights up, and both Shift keys are pointed out for capitals — one Shift, always the opposite hand.",
  homeKeysL1: "Home row: a s d f and j k l ;",
  homeKeysL2: "Thumbs rest on the space bar and do nothing else",
  homeKeysL3: "Eyes stay on the stream, never on the keys",

  homeSpeedTitle: "Measure where you are",
  homeSpeedBody:
    "A sixty-second run over common English words. No lessons, no hints — just your words per minute, your accuracy, and a number to beat next week.",
  homeSpeedCta: "Start the 60-second test",

  lessonsEyebrow: "The course",
  lessonsTitle: "Twenty-five lessons",
  lessonsIntro:
    "Work through them in order. Each lesson introduces two keys, drills them in short lines, and passes at 90% accuracy or better — so mistakes get fixed before speed arrives.",
  lessonsFaTitle: "Persian course",
  lessonsEnTitle: "English course",
  lessonsEnNote: "For English typing practice; the site stays in Persian.",
  coursesTitle: "Two courses",
  coursesSub: "Practise whichever you like — Persian or English.",
  courseSwitchLabel: "Choose a course",
  courseFaDesc: "From ش and س to the Persian number row — 20 lessons.",
  courseEnDesc: "From j and f to the English number row — 25 lessons.",
  courseStart: "View the lessons",
  courseFaLong:
    "Learn Persian touch typing step by step, from the home row to the Persian number row. Every lesson is short and its drills use only the letters you have learned so far.",
  courseEnLong:
    "English touch typing for anyone who works on an English keyboard: home row letters through punctuation and numbers. Twenty-five short lessons with real text and a star rating for each.",
  lessonWord: "lessons",
  lessonKeys: "Practice keys",

  lessonBreadcrumb: "Lessons",

  practiceEyebrow: "Free practice",
  practiceTitle: "Type something of your own",
  practiceIntro:
    "Paste a paragraph, a code snippet or a quote. The player treats it exactly like a lesson: live speed, accuracy, and the next key highlighted on the keyboard.",
  practiceLabel: "Your text",
  practiceHint: "At least 20 characters. Newlines are kept.",
  practiceReset: "Reset to sample",
  practiceStart: "Start practising",
  practiceChars: "{n} characters · {w} words",
  practiceUseDifferent: "← Use different text",
  practiceSessionTitle: "Practice",
  practiceSessionSub: "{n} characters",

  testEyebrow: "Speed test",
  testTitle: "Sixty seconds, no hints",
  testIntro:
    "Pick a passage or the random word list, then type for one minute. The test ends when the time runs out, not when the text does — so keep typing until the timer stops.",
  testReadyTitle: "Ready when you are",
  testReadyBody:
    "The clock starts on your first keystroke. Backspace is allowed, but every wrong key still counts against your accuracy.",
  testBest: "Best",
  testTaken: "Taken",
  testStart: "Start the 60-second test",
  testSessionSub: "Sixty seconds on the clock.",
  testChooseTitle: "Pick a text",
  testChooseBody:
    "Each one is a minute-long run. Or take the random word list if you only want raw speed.",
  testRandom: "Random words",
  testRandomBody: "Common words, endless combinations.",
  testChars: "{n} characters",

  progressEyebrow: "Progress",
  progressTitle: "Where you are",
  progressIntro:
    "Nothing here leaves this browser. Clearing site data, or opening the app on another device, starts from zero.",
  progressEmpty: "No attempts yet.",
  progressStartCta: "Start lesson 1",
  progressLessonsDone: "Lessons done",
  progressBestWpm: "Best lesson WPM",
  progressBestAcc: "Best accuracy",
  progressSpeedTest: "Speed test",
  progressStars: "Stars",
  docMinutes: "min read",
  docsCta: "When you are ready, start here:",
  progressReset: "Reset all progress",
  progressColLesson: "Lesson",
  progressColWpm: "Best WPM",
  progressColAcc: "Best accuracy",
  progressColAttempts: "Attempts",
  progressColStatus: "Status",
  progressDone: "Done",
  progressInProgress: "In progress",
  progressNotStarted: "Not started",

  sessionWpm: "WPM",
  sessionAccuracy: "Accuracy",
  sessionDone: "Done",
  sessionTime: "Time",
  sessionNext: "Next key",
  sessionWellDone: "Well done.",
  sessionRestart: "Restart",
  sessionNewTest: "New test",
  sessionPause: "Pause",
  sessionResume: "Resume",
  sessionShowKeyboard: "Show keyboard",
  sessionHideKeyboard: "Hide keyboard",
  sessionSoundOn: "Sound on",
  sessionSoundOff: "Sound off",
  sessionMissed: "Most missed keys",
  sessionChart: "Progress chart",
  sessionStars: "stars",
  sessionStarsHint: "Keep practising: five stars needs both speed and accuracy.",
  sessionThumb: "thumb",
  sessionSpaceKey: "Space",
  sessionStartSpaceBefore: "Press the",
  sessionStartSpaceAfter: "key on your keyboard to begin.",
  guideTitle: "Before you start: where the hands go",
  guideStep1: "Rest your fingers on the home row — the eight keys in the middle of the keyboard.",
  guideStep2En:
    "با دو انگشت اشاره، دو برجستگی روی F و J را پیدا کن؛ همان‌ها کمک می‌کنند بدون نگاه‌کردن، جای دست را پیدا کنی.",
  guideStep2Fa:
    "با دو انگشت اشاره، دو برجستگی کوچک را پیدا کن؛ همان دو کلیدی که با آن‌ها ب و ت را می‌زنی. برجستگی‌ها کمک می‌کنند بدون نگاه‌کردن، جای دست را پیدا کنی.",
  guideStep3: "Your thumbs rest on the space bar and do nothing else.",
  guideLeft: "Left hand",
  guideRight: "Right hand",
  chartTitle: "Best speed per lesson",
  chartCaption:
    "Each bar is the best WPM recorded for that lesson. The dashed line is the course's average target.",
  chartEmpty: "Finish a lesson to see the chart.",
  sessionPassed: "Lesson passed",
  sessionKeep: "Keep practising",
  sessionTestComplete: "Test complete",
  sessionComplete: "Session complete",
  sessionErrors: "{n} errors",
  sessionKeystrokes: "{n} keystrokes",
  sessionTarget: "Target: {wpm} WPM at {acc}% accuracy.",
  sessionTryAgain: "Try again",
  sessionNextLesson: "Next lesson",
  sessionAllLessons: "All lessons",
  sessionSpeedHome: "Speed test home",
  sessionChangeText: "Change text",
  sessionStartTyping: "Start typing to begin",
} as const;

export type DictKey = keyof typeof en;

const fa: Record<DictKey, string> = {
  brand: "typing-school",
  navLessons: "درس‌ها",
  navPractice: "تمرین",
  navSpeed: "تست سرعت",
  navProgress: "پیشرفت",
  startLesson1: "شروع درس ۱",
  switchLocale: "English",

  footerBlurb:
    "دوره تایپ ده‌انگشتی در بیست درس. هر درس دو حرف تازه، تمرین با واژه‌های واقعی و نمایش انگشت درست روی صفحه‌کلید؛ دقت پیش از سرعت.",
  footerNote:
    "پیشرفت فقط در همین مرورگر ذخیره می‌شود. عکس‌ها نمونه‌های با مجوز آزاد هستند، نه عکس‌های خود سایت.",

  homeEyebrow: "تایپ ده‌انگشتی، اصولی و قدم‌به‌قدم",
  homeTitle: "دیگر به صفحه‌کلید نگاه نکن.",
  homeIntro:
    "بیست درس کوتاه، کل صفحه‌کلید را دو حرف در هر درس آموزش می‌دهد. هر تمرین از واژه‌های واقعی ساخته شده، صفحه‌کلید انگشت درست را نشان می‌دهد و سرعت و دقت همان لحظه به‌روز می‌شود.",
  homeCtaStart: "شروع درس ۱",
  homeCtaTest: "تست سرعت",
  homeMeta: "بدون ثبت‌نام · ذخیره در همین مرورگر · هر درس حدود پنج دقیقه",

  homeHowTitle: "دوره چطور کار می‌کند",
  homeF1Title: "هر بار دو حرف",
  homeF1Body:
    "هر درس یک جفت انگشت تازه اضافه می‌کند. کل صفحه‌کلید یک‌جا روبه‌رویت نمی‌آید تا هر حرکت فرصت خودکارشدن پیدا کند.",
  homeF2Title: "واژه واقعی، از درس اول",
  homeF2Body:
    "تمرین‌ها فقط از حروف آموخته‌شده ساخته می‌شوند، پس از همان ابتدا شبیه زبان است، نه رشته‌ای از حروف تصادفی.",
  homeF3Title: "انگشت نشان داده می‌شود",
  homeF3Body:
    "صفحه‌کلید حرف بعدی را روشن می‌کند و رنگ انگشتش را نشان می‌دهد. چشم روی صفحه بماند، نه روی دست‌ها؛ همین عادت ساخته می‌شود.",

  homeFirstTitle: "از ردیف خانه شروع کن",
  homeFirstSub: "شش درس اول، به ترتیب.",
  homeAllLessons: "همه درس‌ها →",

  homeKeysTitle: "هر کلید مال یک انگشت است",
  homeKeysBody:
    "رنگ‌های روی صفحه‌کلید همان هشت انگشت‌اند. وقتی درسی کلیدی می‌خواهد، انگشت مربوط روشن می‌شود و برای حروف بزرگ، Shift دست مخالف نشان داده می‌شود.",
  homeKeysL1: "ردیف خانه: ش س ی ب و ل ا ت ن م ک گ",
  homeKeysL2: "شست‌ها روی فاصله می‌مانند و کار دیگری نمی‌کنند",
  homeKeysL3: "چشم روی متن، نه روی کلیدها",

  homeSpeedTitle: "جای خودت را اندازه بگیر",
  homeSpeedBody:
    "شصت ثانیه تایپ روی واژه‌های رایج فارسی. بدون درس و بدون راهنما — فقط سرعت، دقت و عددی برای شکستن هفته بعد.",
  homeSpeedCta: "شروع تست ۶۰ ثانیه‌ای",

  lessonsEyebrow: "دوره",
  lessonsTitle: "بیست درس فارسی",
  lessonsIntro:
    "به ترتیب پیش برو. هر درس دو حرف تازه می‌آورد، در چند خط کوتاه تمرین می‌دهد و با دقت ۹۰٪ قبول می‌شود تا اشتباه‌ها قبل از سرعت اصلاح شوند.",
  lessonsFaTitle: "دورهٔ فارسی",
  lessonsEnTitle: "دورهٔ انگلیسی",
  lessonsEnNote: "برای تمرین تایپ انگلیسی؛ رابط سایت فارسی می‌ماند.",
  coursesTitle: "دو دوره",
  coursesSub: "هر کدام را خواستی تمرین کن — فارسی یا انگلیسی.",
  courseSwitchLabel: "انتخاب دوره",
  courseFaDesc: "از ش و س تا ردیف اعداد فارسی — ۲۰ درس.",
  courseEnDesc: "از j و f تا ردیف اعداد انگلیسی — ۲۵ درس.",
  courseStart: "دیدن درس‌ها",
  courseFaLong:
    "در این دوره تایپ ده‌انگشتی فارسی را قدم‌به‌قدم یاد می‌گیری؛ از حروف ردیف خانه تا اعداد فارسی. هر درس کوتاه است و تمرین‌هایش فقط از حروف آموخته‌شده ساخته شده‌اند تا هر حرکت را چند بار تکرار کنی.",
  courseEnLong:
    "دورهٔ تایپ ده‌انگشتی انگلیسی برای کسانی است که با کیبورد انگلیسی کار می‌کنند: از حروف ردیف خانه تا نشانه‌ها و اعداد. بیست‌وپنج درس کوتاه با متن‌های واقعی و ستاره برای هر درس.",
  lessonWord: "درس",
  lessonKeys: "حروف تمرینی",

  lessonBreadcrumb: "درس‌ها",

  practiceEyebrow: "تمرین آزاد",
  practiceTitle: "متن دلخواهت را تایپ کن",
  practiceIntro:
    "یک بند، چند خط کد یا یک شعر بگذار. بازیکن با آن دقیقاً مثل یک درس رفتار می‌کند: سرعت و دقت زنده و حرف بعدی روی صفحه‌کلید.",
  practiceLabel: "متن تو",
  practiceHint: "حداقل ۲۰ نویسه. خط‌های جدید حفظ می‌شوند.",
  practiceReset: "بازگشت به نمونه",
  practiceStart: "شروع تمرین",
  practiceChars: "{n} نویسه · {w} واژه",
  practiceUseDifferent: "→ متن دیگری بنویس",
  practiceSessionTitle: "تمرین آزاد",
  practiceSessionSub: "{n} نویسه",

  testEyebrow: "تست سرعت",
  testTitle: "شصت ثانیه، بدون راهنما",
  testIntro:
    "یک متن یا فهرست واژه‌های تصادفی را انتخاب کن و یک دقیقه تایپ کن. آزمون با تمام‌شدن زمان تمام می‌شود، نه با تمام‌شدن متن؛ پس تا ایست‌کردن ساعت ادامه بده.",
  testReadyTitle: "هر وقت آماده‌ای",
  testReadyBody:
    "ساعت با اولین ضربه شروع می‌شود. Backspace مجاز است، اما هر کلید اشتباه در دقت حساب می‌شود.",
  testBest: "بهترین",
  testTaken: "تعداد",
  testStart: "شروع تست ۶۰ ثانیه‌ای",
  testSessionSub: "شصت ثانیه روی ساعت.",
  testChooseTitle: "یک متن انتخاب کن",
  testChooseBody:
    "هر متن یک تمرین یک‌دقیقه‌ای است. اگر فقط سرعت خالص می‌خواهی، فهرست واژه‌های تصادفی را انتخاب کن.",
  testRandom: "واژه‌های تصادفی",
  testRandomBody: "واژه‌های رایج، ترکیب‌های بی‌پایان.",
  testChars: "{n} نویسه",

  progressEyebrow: "پیشرفت",
  progressTitle: "کجای مسیری",
  progressIntro:
    "هیچ‌چیز از این مرورگر بیرون نمی‌رود. پاک‌کردن داده‌های سایت یا بازکردن برنامه روی دستگاه دیگر، از صفر شروع می‌شود.",
  progressEmpty: "هنوز تلاشی ثبت نشده.",
  progressStartCta: "شروع درس ۱",
  progressLessonsDone: "درس‌های تمام‌شده",
  progressBestWpm: "بهترین سرعت درس",
  progressBestAcc: "بهترین دقت",
  progressSpeedTest: "تست سرعت",
  progressStars: "ستاره‌ها",
  docMinutes: "دقیقه مطالعه",
  docsCta: "وقتی آماده بودی، از اینجا شروع کن:",
  progressReset: "پاک‌کردن همه پیشرفت",
  progressColLesson: "درس",
  progressColWpm: "بهترین سرعت",
  progressColAcc: "بهترین دقت",
  progressColAttempts: "تلاش",
  progressColStatus: "وضعیت",
  progressDone: "تمام",
  progressInProgress: "در جریان",
  progressNotStarted: "شروع نشده",

  sessionWpm: "کلمه/دقیقه",
  sessionAccuracy: "دقت",
  sessionDone: "پیشرفت",
  sessionTime: "زمان",
  sessionNext: "کلید بعدی",
  sessionWellDone: "آفرین.",
  sessionRestart: "از نو",
  sessionNewTest: "تست تازه",
  sessionPause: "توقف",
  sessionResume: "ادامه",
  sessionShowKeyboard: "نمایش صفحه‌کلید",
  sessionHideKeyboard: "پنهان‌کردن صفحه‌کلید",
  sessionSoundOn: "صدا روشن",
  sessionSoundOff: "صدا خاموش",
  sessionMissed: "بیشترین اشتباه",
  sessionChart: "نمودار پیشرفت",
  sessionStars: "ستاره",
  sessionStarsHint: "برای پنج ستاره باید هم دقت و هم سرعت بالا برود.",
  sessionThumb: "شست",
  sessionSpaceKey: "فاصله",
  sessionStartSpaceBefore: "برای شروع، کلید",
  sessionStartSpaceAfter: "کیبوردتان را فشار دهید.",
  guideTitle: "قبل از شروع: جای دست‌ها",
  guideStep1: "انگشت‌ها را روی ردیف خانه بگذار — همان هشت کلید وسط صفحه‌کلید.",
  guideStep2En:
    "با دو انگشت اشاره، دو برجستگی روی F و J را پیدا کن؛ همان‌ها کمک می‌کنند بدون نگاه‌کردن، جای دست را پیدا کنی.",
  guideStep2Fa:
    "با دو انگشت اشاره، دو برجستگی کوچک را پیدا کن؛ همان دو کلیدی که با آن‌ها ب و ت را می‌زنی. برجستگی‌ها کمک می‌کنند بدون نگاه‌کردن، جای دست را پیدا کنی.",
  guideStep3: "شست‌ها روی دکمهٔ فاصله می‌مانند و کار دیگری نمی‌کنند.",
  guideLeft: "دست چپ",
  guideRight: "دست راست",
  chartTitle: "بهترین سرعت در هر درس",
  chartCaption:
    "هر میله بهترین سرعت ثبت‌شده برای آن درس است. خط‌چین، میانگین هدف دوره است.",
  chartEmpty: "برای دیدن نمودار، یک درس را تمام کن.",
  sessionPassed: "درس قبول شد",
  sessionKeep: "باز هم تمرین کن",
  sessionTestComplete: "آزمون تمام شد",
  sessionComplete: "تمرین تمام شد",
  sessionErrors: "{n} خطا",
  sessionKeystrokes: "{n} ضربه",
  sessionTarget: "هدف: {wpm} کلمه در دقیقه با دقت {acc}٪.",
  sessionTryAgain: "یک بار دیگر",
  sessionNextLesson: "درس بعدی",
  sessionAllLessons: "همه درس‌ها",
  sessionSpeedHome: "صفحه تست سرعت",
  sessionChangeText: "تغییر متن",
  sessionStartTyping: "برای شروع تایپ کن",
};

export const DICTS: Record<Locale, Record<DictKey, string>> = { en, fa };

export function getDict(locale: Locale): Record<DictKey, string> {
  return DICTS[locale];
}

/** Replace `{name}` placeholders. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** Persian numerals for the Persian UI; Latin digits everywhere else. */
export function num(value: string | number, locale: Locale): string {
  const text = String(value);
  if (locale !== "fa") return text;
  return text.replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
}

const WORD_ONES = ["", "یک", "دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "نه"];
const WORD_TEENS = [
  "ده",
  "یازده",
  "دوازده",
  "سیزده",
  "چهارده",
  "پانزده",
  "شانزده",
  "هفده",
  "هجده",
  "نوزده",
];
const WORD_TENS = ["", "", "بیست", "سی", "چهل", "پنجاه", "شصت", "هفتاد", "هشتاد", "نود"];

/** Persian number word, 0–99: 1 → یک, 21 → بیست و یک. */
export function faWord(value: number): string {
  if (value === 0) return "صفر";
  if (value < 10) return WORD_ONES[value];
  if (value < 20) return WORD_TEENS[value - 10];

  const tens = Math.floor(value / 10);
  const rest = value % 10;
  return rest === 0 ? WORD_TENS[tens] : `${WORD_TENS[tens]} و ${WORD_ONES[rest]}`;
}
