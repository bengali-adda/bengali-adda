// Ornament dividers (DESIGN.md §4). Decorative: aria-hidden.

export function AlpanaDivider({ className = "" }: { className?: string }) {
  return <div className={`alpana ${className}`} aria-hidden="true" />;
}

const festive = ["--festive-red", "--festive-yellow", "--festive-lime", "--festive-cyan", "--festive-magenta"];

export function DancersDivider() {
  return (
    <div className="dancers" aria-hidden="true">
      <span className="dancers__rule" />
      <span className="dancers__dots">
        {festive.map((c) => (
          <span key={c} style={{ background: `var(${c})` }} />
        ))}
      </span>
      <span className="dancers__rule" />
    </div>
  );
}

export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 96 12" aria-hidden="true" focusable="false">
      <path d="M2 6 H36" stroke="currentColor" strokeWidth="1.5" />
      <path d="M60 6 H94" stroke="currentColor" strokeWidth="1.5" />
      <path d="M48 1 C51 4 51 8 48 11 C45 8 45 4 48 1Z" fill="currentColor" />
      <circle cx="40" cy="6" r="1.6" fill="currentColor" />
      <circle cx="56" cy="6" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function Scallop() {
  return <div className="scallop" aria-hidden="true" />;
}
