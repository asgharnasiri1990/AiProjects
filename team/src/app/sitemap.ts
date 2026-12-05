import type { MetadataRoute } from "next";
import { members } from "@/content/team";
import { locales } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  return [
    ...locales.map((locale) => ({
      url: `${base}/${locale}`,
      changeFrequency: "monthly" as const,
      priority: 1,
    })),
    ...locales.flatMap((locale) =>
      members.map((member) => ({
        url: `${base}/${locale}/team/${member.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ),
  ];
}
