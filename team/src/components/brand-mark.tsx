export function BrandMark({
  size = 30,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="arta-mark"
          x1="5"
          y1="35"
          x2="35"
          y2="4"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#B96C2A" />
          <stop offset=".55" stopColor="#F0A24C" />
          <stop offset="1" stopColor="#F6D3A4" />
        </linearGradient>
      </defs>
      <path
        d="M20 4.5 35.5 35.5H27.8L20 18.6 12.2 35.5H4.5L20 4.5Z"
        stroke="url(#arta-mark)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M13.4 26.5h13.2"
        stroke="#F0A24C"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="20" cy="4.5" r="1.9" fill="#F0A24C" />
    </svg>
  );
}
