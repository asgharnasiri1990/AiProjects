"use client";

export function PlaceholderSocials({ label }: { label: string }) {
  const icons = [
    {
      name: "Telegram",
      path: "M21 3 10 14m11-11-7 18-4-7-7-4 18-7Z",
      stroke: true,
    },
    {
      name: "GitHub",
      path: "M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z",
      stroke: false,
    },
    {
      name: "X",
      path: "M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L3 2h6.4l4.4 5.8L18.9 2Zm-1.1 18h1.7L8.4 3.8H6.6L17.8 20Z",
      stroke: false,
    },
  ];

  return (
    <div className="flex gap-2" aria-label={label}>
      {icons.map((icon) => (
        <a
          key={icon.name}
          href="#"
          onClick={(event) => event.preventDefault()}
          title={label}
          aria-label={`${icon.name} — ${label}`}
          className="grid h-8 w-8 place-items-center rounded-full border border-line/60 text-muted transition-colors hover:border-line hover:text-accent"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={icon.stroke ? "none" : "currentColor"}
            stroke={icon.stroke ? "currentColor" : "none"}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={icon.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}
