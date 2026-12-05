/**
 * Standard Persian keyboard (ISIRI 9147 / Windows fa-IR), same physical rows
 * as the English layout. Only the characters change; the finger for a given
 * physical key does not.
 */

import { KEY_ROWS, hintFromRows, type KeyDef, type KeyHint } from "./keyboard";

export const KEY_ROWS_FA: KeyDef[][] = KEY_ROWS.map((row) =>
  row.map((key) => {
    switch (key.id) {
      // Number row — Persian digits are unshifted.
      case "Key-`": return { ...key, label: "`", shift: "~" };
      case "Key-1": return { ...key, label: "۱", shift: "!" };
      case "Key-2": return { ...key, label: "۲", shift: "@" };
      case "Key-3": return { ...key, label: "۳", shift: "#" };
      case "Key-4": return { ...key, label: "۴", shift: "$" };
      case "Key-5": return { ...key, label: "۵", shift: "%" };
      case "Key-6": return { ...key, label: "۶", shift: "^" };
      case "Key-7": return { ...key, label: "۷", shift: "&" };
      case "Key-8": return { ...key, label: "۸", shift: "*" };
      case "Key-9": return { ...key, label: "۹", shift: "(" };
      case "Key-0": return { ...key, label: "۰", shift: ")" };
      case "Key--": return { ...key, label: "-", shift: "_" };
      case "Key-=": return { ...key, label: "=", shift: "+" };

      // Top letter row.
      case "Key-q": return { ...key, label: "ض" };
      case "Key-w": return { ...key, label: "ص" };
      case "Key-e": return { ...key, label: "ث" };
      case "Key-r": return { ...key, label: "ق" };
      case "Key-t": return { ...key, label: "ف" };
      case "Key-y": return { ...key, label: "غ" };
      case "Key-u": return { ...key, label: "ع" };
      case "Key-i": return { ...key, label: "ه" };
      case "Key-o": return { ...key, label: "خ" };
      case "Key-p": return { ...key, label: "ح" };
      case "Key-[": return { ...key, label: "ج" };
      case "Key-]": return { ...key, label: "چ" };

      // Home row.
      case "Key-a": return { ...key, label: "ش" };
      case "Key-s": return { ...key, label: "س" };
      case "Key-d": return { ...key, label: "ی" };
      case "Key-f": return { ...key, label: "ب" };
      case "Key-g": return { ...key, label: "ل" };
      case "Key-h": return { ...key, label: "ا", shift: "آ" };
      case "Key-j": return { ...key, label: "ت" };
      case "Key-k": return { ...key, label: "ن" };
      case "Key-l": return { ...key, label: "م" };
      case "Key-;": return { ...key, label: "ک" };
      case "Quote": return { ...key, label: "گ" };

      // Bottom row.
      case "Key-z": return { ...key, label: "ظ" };
      case "Key-x": return { ...key, label: "ط" };
      case "Key-c": return { ...key, label: "ز" };
      case "Key-v": return { ...key, label: "ر" };
      case "Key-b": return { ...key, label: "ذ" };
      case "Key-n": return { ...key, label: "د" };
      case "Key-m": return { ...key, label: "پ" };
      case "Key-,": return { ...key, label: "و" };
      case "Key-.": return { ...key, label: "." };
      case "Key-/": return { ...key, label: "/" };

      default:
        return key;
    }
  }),
);

export function hintForFa(char: string | undefined): KeyHint {
  return hintFromRows(KEY_ROWS_FA, char);
}

export const FINGER_LABEL_FA: Record<string, string> = {
  "l-pinky": "انگشت کوچک چپ",
  "l-ring": "انگشت حلقه چپ",
  "l-middle": "انگشت وسط چپ",
  "l-index": "انگشت اشاره چپ",
  "r-index": "انگشت اشاره راست",
  "r-middle": "انگشت وسط راست",
  "r-ring": "انگشت حلقه راست",
  "r-pinky": "انگشت کوچک راست",
};
