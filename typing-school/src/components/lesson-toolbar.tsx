import Link from "next/link";

/** Small toolbar above a lesson, in the reference site's order. */
export function LessonToolbar({ nextId }: { nextId: string | null }) {
  const items: { href: string; label: string }[] = [
    { href: "/progress", label: "نمودار پیشرفت" },
    { href: "/lessons", label: "فهرست درس‌ها" },
  ];

  if (nextId) items.push({ href: `/lessons/${nextId}`, label: "درس بعدی" });

  return (
    <div className="lesson-toolbar mb-5 flex flex-wrap items-center gap-2">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-md border border-line-strong bg-white px-3 py-1.5 text-[13px] text-body transition-colors hover:border-teal hover:text-teal-dark"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
