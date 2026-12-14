import { LESSONS } from "@/data/lessons";
import { LESSONS_FA } from "@/data/lessons-fa";
import type { ProgressState } from "@/lib/progress";

/** Everything a badge can look at, derived from the local progress store. */
export type BadgeStats = {
  lessons: number;
  faLessons: number;
  enLessons: number;
  fiveStars: number;
  totalStars: number;
  bestWpm: number;
  bestAccuracy: number;
  tests: number;
};

export function badgeStats(progress: ProgressState): BadgeStats {
  const fa = LESSONS_FA.map((lesson) => progress.lessons[lesson.id]).filter(Boolean);
  const en = LESSONS.map((lesson) => progress.lessons[lesson.id]).filter(Boolean);
  const all = [...fa, ...en];

  return {
    lessons: all.filter((record) => record.completed).length,
    faLessons: fa.filter((record) => record.completed).length,
    enLessons: en.filter((record) => record.completed).length,
    fiveStars: all.filter((record) => (record.bestStars ?? 0) >= 5).length,
    totalStars: all.reduce((sum, record) => sum + (record.bestStars ?? 0), 0),
    bestWpm: all.reduce((best, record) => Math.max(best, record.bestWpm), 0),
    bestAccuracy: all.reduce((best, record) => Math.max(best, record.bestAccuracy), 0),
    tests: progress.speedTest?.attempts ?? 0,
  };
}

export type BadgeIcon = "flag" | "book" | "target" | "star" | "medal" | "bolt" | "keyboard";

export type Badge = {
  id: string;
  title: string;
  description: string;
  icon: BadgeIcon;
  earned: (stats: BadgeStats) => boolean;
};

/** Persian copy lives here: the site is Persian-only, unlike the player dictionary. */
export const BADGES: Badge[] = [
  {
    id: "first-lesson",
    title: "اولین قدم",
    description: "اولین درس را کامل کن.",
    icon: "flag",
    earned: (s) => s.lessons >= 1,
  },
  {
    id: "ten-lessons",
    title: "ده درس",
    description: "ده درس را کامل کن.",
    icon: "book",
    earned: (s) => s.lessons >= 10,
  },
  {
    id: "half-way",
    title: "نیمهٔ راه",
    description: "نصف درس‌های دو دوره را کامل کن.",
    icon: "target",
    earned: (s) => s.lessons >= Math.ceil((LESSONS.length + LESSONS_FA.length) / 2),
  },
  {
    id: "fa-course",
    title: "دورهٔ فارسی",
    description: "هر بیست درس فارسی را کامل کن.",
    icon: "flag",
    earned: (s) => s.faLessons >= LESSONS_FA.length,
  },
  {
    id: "en-course",
    title: "دورهٔ انگلیسی",
    description: "هر بیست‌وپنج درس انگلیسی را کامل کن.",
    icon: "flag",
    earned: (s) => s.enLessons >= LESSONS.length,
  },
  {
    id: "five-stars-five",
    title: "پنج ستاره",
    description: "پنج درس را با پنج ستاره تمام کن.",
    icon: "star",
    earned: (s) => s.fiveStars >= 5,
  },
  {
    id: "five-stars-twenty-five",
    title: "ستاره‌باران",
    description: "بیست‌وپنج درس را با پنج ستاره تمام کن.",
    icon: "star",
    earned: (s) => s.fiveStars >= 25,
  },
  {
    id: "stars-hundred",
    title: "صد ستاره",
    description: "در مجموع صد ستاره جمع کن.",
    icon: "medal",
    earned: (s) => s.totalStars >= 100,
  },
  {
    id: "speed-40",
    title: "تندنویس",
    description: "در یک درس به ۴۰ کلمه در دقیقه برس.",
    icon: "bolt",
    earned: (s) => s.bestWpm >= 40,
  },
  {
    id: "perfect",
    title: "بی‌خطا",
    description: "یک درس را با دقت ۱۰۰٪ تمام کن.",
    icon: "target",
    earned: (s) => s.bestAccuracy >= 100,
  },
  {
    id: "first-test",
    title: "آزمون اول",
    description: "یک تست سرعت بده.",
    icon: "keyboard",
    earned: (s) => s.tests >= 1,
  },
  {
    id: "three-tests",
    title: "آزمون‌دهٔ جدی",
    description: "سه تست سرعت بده.",
    icon: "keyboard",
    earned: (s) => s.tests >= 3,
  },
];

export function earnedCount(stats: BadgeStats): number {
  return BADGES.filter((badge) => badge.earned(stats)).length;
}
