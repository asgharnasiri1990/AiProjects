import { fa } from "./fa";
import { en } from "./en";
import type { Dict, Lang } from "./types";

export const dicts: Record<Lang, Dict> = { fa, en };

export const defaultLang: Lang = "fa";

export function getDict(lang: Lang): Dict {
  return dicts[lang] ?? fa;
}

export type {
  CaseStudy,
  ContactItem,
  DemoCase,
  Dict,
  IconName,
  Lang,
  Lawyer,
  Speciality,
  Stat,
  StatusKey,
  Step,
} from "./types";
