/** Small antique-gold divider: hairline – diamond – hairline. */
export default function Ornament({ className = "", color = "#B8955B" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 12" className={`h-3 w-[120px] ${className}`} fill="none" aria-hidden>
      <path d="M0 6h48M72 6h48" stroke={color} strokeWidth=".8" />
      <path d="M60 1l5 5-5 5-5-5z" stroke={color} strokeWidth=".8" />
      <circle cx="60" cy="6" r="1.3" fill={color} />
    </svg>
  );
}
