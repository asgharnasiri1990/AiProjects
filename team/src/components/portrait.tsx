import Image from "next/image";
import { initials, type Member } from "@/content/team";
import type { Locale } from "@/lib/i18n";

export function Portrait({
  member,
  locale,
  size = "card",
  className = "",
}: {
  member: Member;
  locale: Locale;
  size?: "card" | "hero";
  className?: string;
}) {
  const letters = initials(member);

  return (
    <div
      className={`portrait-glow relative overflow-hidden rounded-xl border border-line bg-surface ${className}`}
      aria-hidden={member.photo ? undefined : "true"}
    >
      {member.photo ? (
        <Image
          src={member.photo}
          alt={member.name[locale]}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-top"
        />
      ) : (
        <>
          <div className="absolute inset-0 grid-backdrop opacity-70" />
          <div className="absolute -end-10 -top-14 h-40 w-40 rounded-full border border-accent/40" />
          <div className="absolute -end-2 -top-8 h-28 w-28 rounded-full border border-line-strong/70" />
          <div className="absolute -bottom-16 -start-10 h-36 w-36 rounded-full border border-line-strong/50" />
          <span
            className={`absolute bottom-[0.55rem] start-4 font-display font-semibold leading-none text-ink ${
              size === "hero"
                ? "text-[7rem] md:text-[9.5rem]"
                : "text-[4.6rem] sm:text-[5.2rem]"
            }`}
          >
            {letters}
          </span>
        </>
      )}

    </div>
  );
}
