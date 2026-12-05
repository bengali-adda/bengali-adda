// Lotus mandala line art (DESIGN.md §4.1). Decorative: always aria-hidden.
const outer = Array.from({ length: 16 }, (_, i) => i * 22.5);
const inner = Array.from({ length: 12 }, (_, i) => i * 30 + 15);
const dots = Array.from({ length: 32 }, (_, i) => i * 11.25);

export function Mandala({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="-100 -100 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
      focusable="false"
    >
      {outer.map((a) => (
        <g key={`o${a}`} transform={`rotate(${a})`}>
          <path d="M-13 -60 Q-17 -82 0 -98 Q17 -82 13 -60" />
          <path d="M-7 -64 Q-9 -78 0 -89 Q9 -78 7 -64" />
          <circle cx="0" cy="-74" r="1.6" fill="currentColor" stroke="none" />
        </g>
      ))}
      <circle r="60" />
      <circle r="56" />
      {dots.map((a) => (
        <circle key={`d${a}`} cx="0" cy="-52" r="1" fill="currentColor" stroke="none" transform={`rotate(${a})`} />
      ))}
      {inner.map((a) => (
        <path key={`i${a}`} d="M-9 -26 Q-10 -38 0 -47 Q10 -38 9 -26" transform={`rotate(${a})`} />
      ))}
      <circle r="26" />
      <circle r="22" />
      <circle r="8" />
    </svg>
  );
}
