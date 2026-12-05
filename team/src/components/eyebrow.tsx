import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { latinLabel } from "@/lib/styles";

export function Eyebrow({
  locale,
  children,
  tone = "muted",
  className = "",
}: {
  locale: Locale;
  children: ReactNode;
  tone?: "muted" | "onAccent";
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-2.5 font-mono ${
        locale === "fa" ? "text-[11px]" : "text-[10px]"
      } ${latinLabel(locale)} ${
        tone === "onAccent" ? "text-on-accent" : "text-muted"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1 w-1 shrink-0 rounded-full ${
          tone === "onAccent" ? "bg-on-accent" : "bg-accent"
        }`}
      />
      {children}
    </p>
  );
}
