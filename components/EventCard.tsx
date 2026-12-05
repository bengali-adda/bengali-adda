import type { CSSProperties } from "react";
import type { EventItem, Festive } from "@/content/site";

export function accentVar(a: Festive) {
  return `var(--festive-${a})`;
}

// Event card with one festive accent strip and a text tag (DESIGN.md §6, §8).
export function EventCard({ item }: { item: EventItem }) {
  const style = { "--accent": accentVar(item.accent) } as CSSProperties;
  return (
    <article className="card card--strip" style={style}>
      <div className="card__head">
        <h3>{item.title}</h3>
        <span className={`tag${item.accent === "red" ? " tag--light-text" : ""}`}>{item.tag}</span>
      </div>
      {item.venue && <p className="card__meta">{item.venue}</p>}
      <p>{item.text}</p>
    </article>
  );
}
