import { useId } from "react";
import { BRAND } from "@/lib/site";

type Tone = "light" | "dark"; // light = for dark backgrounds, dark = for light backgrounds

const palette = {
  light: {
    g0: "#FAF0D4",
    g1: "#D5B168",
    g2: "#A57F3B",
    text: "#F5EFE5",
    sub: "#D6BD8B",
  },
  dark: {
    g0: "#D6B265",
    g1: "#A88138",
    g2: "#6F511C",
    text: "#380D19",
    sub: "#86642F",
  },
};

/** Faceted diamond line-art emblem framing a crisp serif JV monogram. */
export function Monogram({ tone = "light", className = "" }: { tone?: Tone; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `jv-diamond-${uid}`;
  const c = palette[tone];

  return (
    <svg
      viewBox="0 0 120 96"
      className={`drop-shadow-[0_2px_8px_rgba(213,177,104,0.18)] ${className}`}
      role="img"
      aria-label={`${BRAND.name} diamond monogram`}
      fill="none"
    >
      <defs>
        <linearGradient id={gradId} x1="10" y1="8" x2="110" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c.g0} />
          <stop offset="50%" stopColor={c.g1} />
          <stop offset="100%" stopColor={c.g2} />
        </linearGradient>
      </defs>

      {/* Outer Diamond Silhouette */}
      <polygon
        points="30,8 90,8 110,34 60,88 10,34"
        stroke={`url(#${gradId})`}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Inner Facet Lines framing the center shield */}
      <path
        d="M30 8 L42 22 L60 8 L78 22 L90 8 M10 34 H30 L42 22 M110 34 H90 L78 22 M30 34 L60 88 L90 34"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Interlaced JV Ligature centered cleanly inside the diamond shield */}
        <g transform="translate(39.5 24.5) scale(0.22)">
          <path
            d="M34 18 H72 C84 18 92 24 100 38 L128 84 L164 18 H172 L124 104 L79 26 V66 C79 98 58 114 34 114 C16 114 6 102 8 92 C10 85 17 83 22 88 C26 92 24 104 38 104 C54 104 64 91 64 66 V24 H50 C41 24 35 21 34 18 Z"
            fill={`url(#${gradId})`}
          />
        </g>
    </svg>
  );
}

export default function Logo({
  tone = "light",
  variant = "horizontal",
  className = "",
}: {
  tone?: Tone;
  variant?: "horizontal" | "mark";
  className?: string;
}) {
  const c = palette[tone];
  if (variant === "mark") return <Monogram tone={tone} className={className} />;

  return (
    <span className={`group/logo inline-flex items-center gap-3.5 ${className}`}>
      <Monogram
        tone={tone}
        className="h-12 w-auto transition-transform duration-500 ease-[var(--ease-royal)] group-hover/logo:scale-105 md:h-14"
      />
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[1.7rem] font-medium uppercase tracking-[0.22em]"
          style={{ color: c.text }}
        >
          {BRAND.name}
        </span>
        <span className="label mt-1.5 !text-[0.5rem] !tracking-[0.5em]" style={{ color: c.sub }}>
          Fine Jewellery
        </span>
      </span>
    </span>
  );
}
