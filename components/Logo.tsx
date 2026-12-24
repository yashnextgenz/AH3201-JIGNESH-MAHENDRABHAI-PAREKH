import { BRAND } from "@/lib/site";

type Tone = "light" | "dark"; // light = for dark backgrounds, dark = for light backgrounds

const palette = {
  light: { a: "#D6BD8B", b: "#B8955B", text: "#F5EFE5", sub: "#D6BD8B" },
  dark: { a: "#B8955B", b: "#72283A", text: "#380D19", sub: "#B8955B" },
};

/** Custom monogram: interlaced serif initials inside a palace-arch frame. */
export function Monogram({ tone = "light", className = "" }: { tone?: Tone; className?: string }) {
  const c = palette[tone];
  const [first, second] = BRAND.initials;
  return (
    <svg viewBox="0 0 64 76" className={className} role="img" aria-label={`${BRAND.name} monogram`} fill="none">
      {/* outer + inner arch */}
      <path d="M6 72V32C6 14 18 4 32 4s26 10 26 28v40z" stroke={c.b} strokeWidth="1" />
      <path d="M10.5 68V32.5C10.5 17 20.5 8.5 32 8.5s21.5 8.5 21.5 24V68z" stroke={c.a} strokeWidth=".6" opacity=".7" />
      {/* crown diamond */}
      <path d="M32 0.8l2.2 2.7L32 6.2l-2.2-2.7z" fill={c.a} />
      {/* initials */}
      <g fontFamily="var(--font-cormorant), 'Cormorant Garamond', Georgia, serif" textAnchor="middle">
        <text x="40" y="56" fontSize="42" fontWeight="500" fill={c.b}>
          {second}
        </text>
        <text x="25" y="54" fontSize="44" fontStyle="italic" fontWeight="500" fill={c.a}>
          {first}
        </text>
      </g>
      {/* base ornament */}
      <path d="M16 68h32" stroke={c.a} strokeWidth=".6" />
      <circle cx="32" cy="68" r="1.4" fill={c.a} />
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
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Monogram tone={tone} className="h-11 w-auto" />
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
