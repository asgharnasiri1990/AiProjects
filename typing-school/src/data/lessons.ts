/**
 * The course. 25 lessons, keys introduced two at a time in finger pairs, in
 * the same order the reference site uses — index, middle, ring, pinky, then
 * the inner columns, then the bottom row, Shift, punctuation and numbers.
 *
 * Every drill uses only keys unlocked up to that lesson.
 */

export type Lesson = {
  /** URL slug, e.g. "lesson-7". */
  id: string;
  number: number;
  title: string;
  /** The keys this lesson introduces, as printed labels. */
  newKeys: string[];
  /** One-line description of what is being taught. */
  focus: string;
  /** WPM needed to pass the lesson. */
  targetWpm: number;
  /** Accuracy (percent) needed to pass the lesson. */
  targetAccuracy: number;
  /** Drill lines; joined with a space to form the typing stream. */
  lines: string[];
};

const lesson = (
  number: number,
  title: string,
  newKeys: string[],
  focus: string,
  lines: string[],
  targetWpm = 20,
): Lesson => ({
  id: `lesson-${number}`,
  number,
  title,
  newKeys,
  focus,
  targetWpm,
  targetAccuracy: 90,
  lines,
});

export const LESSONS: Lesson[] = [
  lesson(
    1,
    "Home row: J and F",
    ["j", "f"],
    "Index fingers on the home row",
    ["jf jf jf jf jf", "fj fj fj fj fj", "jj ff jf fj", "fjf jfj ffj jjf"],
    10,
  ),
  lesson(
    2,
    "Home row: K and D",
    ["k", "d"],
    "Middle fingers join the home row",
    ["kd kd kd kd kd", "dk dk dk dk dk", "jf kd fj dk", "jk fd kj df jkfd"],
    12,
  ),
  lesson(
    3,
    "Top row: U and R",
    ["u", "r"],
    "Reaching up from the home row",
    ["ur ur ur ur ur", "ru ru ru ru ru", "jf kd ur ru", "fru juk dru ruf"],
    12,
  ),
  lesson(
    4,
    "Top row: I and E",
    ["i", "e"],
    "Index fingers on the top row",
    ["ie ie ie ie ie", "ei ei ei ei ei", "ur ie ru ei", "fire dire ride ire"],
    15,
  ),
  lesson(
    5,
    "Home row: L and S",
    ["l", "s"],
    "Ring fingers on the home row",
    ["ls ls ls ls ls", "sl sl sl sl sl", "sell file else life", "silk self lise dies"],
    15,
  ),
  lesson(
    6,
    "Top row: O and W",
    ["o", "w"],
    "Ring fingers on the top row",
    ["ow ow ow ow ow", "wo wo wo wo wo", "wood word sold fold", "world lower flower"],
    18,
  ),
  lesson(
    7,
    "Home row: A and ;",
    ["a", ";"],
    "Pinkies on the home row",
    ["a; a; a; a; a;", ";a ;a ;a ;a ;a", "sale fail idea real", "false raise sari read"],
    18,
  ),
  lesson(
    8,
    "Home row: G and H",
    ["g", "h"],
    "Inner index reach",
    ["gh gh gh gh gh", "hg hg hg hg hg", "high gold girl should", "huge sage dash gosh"],
    20,
  ),
  lesson(
    9,
    "Top row: Q and P",
    ["q", "p"],
    "Pinkies on the top row",
    ["qp qp qp qp qp", "pq pq pq pq pq", "quip equal please shape", "paper appear asleep"],
    20,
  ),
  lesson(
    10,
    "Top row: T and Y",
    ["t", "y"],
    "Inner index reach upward",
    ["ty ty ty ty ty", "yt yt yt yt yt", "type today study light", "try style story early"],
    22,
  ),
  lesson(
    11,
    "Bottom row: M and V",
    ["m", "v"],
    "Index fingers reach down",
    ["mv mv mv mv mv", "vm vm vm vm vm", "move time value arrive", "movie improve remove"],
    22,
  ),
  lesson(
    12,
    "Bottom row: C and ,",
    ["c", ","],
    "Middle finger drops to the bottom",
    ["c, c, c, c, c,", ",c ,c ,c ,c ,c", "code space voice clear", "comma, place, price, race,"],
    22,
  ),
  lesson(
    13,
    "Bottom row: B and N",
    ["b", "n"],
    "Index fingers on the bottom row",
    ["bn bn bn bn bn", "nb nb nb nb nb", "begin number bring learn", "button banner banana"],
    22,
  ),
  lesson(
    14,
    "Bottom row: X and .",
    ["x", "."],
    "Ring finger drops down",
    ["x. x. x. x. x.", ".x .x .x .x .x", "next exact mix expect.", "explain relax simply."],
    24,
  ),
  lesson(
    15,
    "Bottom row: Z and '",
    ["z", "'"],
    "Pinky drops down",
    ["z' z' z' z' z'", "'z 'z 'z 'z 'z", "zero size amazing don't", "puzzle dizzy wasn't"],
    24,
  ),
  lesson(
    16,
    "Shift and capitals",
    ["Shift"],
    "One Shift key, opposite hand",
    [
      "The Quick Type",
      "Start Small, Finish Strong",
      "Keep Eyes Up, Hands Home",
      "Big Goals Need Quiet Practice",
    ],
    24,
  ),
  lesson(
    17,
    "Review: whole alphabet",
    ["a-z"],
    "All letters, natural sentences",
    [
      "The best way to learn to type is to slow down, keep your eyes on the screen,",
      "and let your fingers find the keys. Speed comes later, and accuracy comes first.",
    ],
    26,
  ),
  lesson(
    18,
    "Question and exclamation",
    ["?", "!"],
    "Punctuation that carries tone",
    ["Why? How? What? Where?", "Does it work? Yes!", "Amazing! Try again!", "Really? Show me!"],
    24,
  ),
  lesson(
    19,
    "Parentheses",
    ["(", ")"],
    "Both hands, one reach",
    [
      "(copy) (paste) (save) (find)",
      "Press (Enter) and (Tab).",
      "Use (Shift) for capitals.",
      "(Quiet) focus, (quick) work.",
    ],
    24,
  ),
  lesson(
    20,
    "Numbers: 4 and 7",
    ["4", "7"],
    "Index fingers on the number row",
    ["47 74 47 74", "474 747 474 747", "4477 7744 4747", "4 7 44 77 444 777"],
    18,
  ),
  lesson(
    21,
    "Numbers: 3 and 8",
    ["3", "8"],
    "Middle fingers on the number row",
    ["38 83 38 83", "383 838 383 838", "3388 8833 3838", "3 8 33 88 333 888"],
    18,
  ),
  lesson(
    22,
    "Numbers: 2 and 9",
    ["2", "9"],
    "Ring fingers on the number row",
    ["29 92 29 92", "292 929 292 929", "2299 9922 2929", "2 9 22 99 222 999"],
    18,
  ),
  lesson(
    23,
    "Numbers: 5 and 6",
    ["5", "6"],
    "Index fingers, inner number row",
    ["56 65 56 65", "565 656 565 656", "5566 6655 5656", "5 6 55 66 555 666"],
    18,
  ),
  lesson(
    24,
    "Numbers: 1 and 0",
    ["1", "0"],
    "Pinkies on the number row",
    ["10 01 10 01", "101 010 101 010", "1100 0011 1010", "1 0 11 00 111 000"],
    18,
  ),
  lesson(
    25,
    "Numbers review",
    ["0-9"],
    "Real numbers, real lengths",
    ["2026 1999 42 365", "1000 2500 750 100", "1234 5678 90 12", "7 24 60 128 512"],
    20,
  ),
];

export const LESSON_COUNT = LESSONS.length;

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((item) => item.id === id);
}

export function lessonText(item: Lesson): string {
  return item.lines.join(" ");
}

export function nextLessonId(id: string): string | null {
  const index = LESSONS.findIndex((item) => item.id === id);
  if (index === -1 || index === LESSONS.length - 1) return null;
  return LESSONS[index + 1].id;
}
