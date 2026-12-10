import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { AlpanaDivider } from "@/components/Dividers";
import { accentVar } from "@/components/EventCard";
import { PageHead } from "@/components/PageHead";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolio } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Bong Fest, Jolshaghor, SRIJON, Bengali classes and welfare drives: a portfolio of Bengali Adda's work in Lucknow.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHead bn="আমাদের কাজ" en="Our portfolio" lead={portfolio.lead} />

      <section className="section section--maroon" aria-labelledby="at-a-glance">
        <div className="container">
          <SectionHeading id="at-a-glance" bn="এক নজরে" en="At a glance" />
          <ul className="stats">
            {portfolio.stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="projects">
        <div className="container">
          <SectionHeading id="projects" bn="উল্লেখযোগ্য উদ্যোগ" en="Signature projects" />
          <div className="grid grid--3">
            {portfolio.projects.map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className="card card--strip"
                style={{ "--accent": accentVar(p.accent) } as CSSProperties}
              >
                <div className="card__head">
                  <span className="card__bn" lang="bn">{p.titleBn}</span>
                  <span className={`tag${p.accent === "red" ? " tag--light-text" : ""}`}>{p.tag}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="card__more" aria-hidden="true">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AlpanaDivider />

      <section className="section" aria-labelledby="record">
        <div className="container">
          <SectionHeading id="record" bn="আমাদের পথচলা" en="The full record" />
          <div className="grid grid--2">
            {portfolio.record.map((group) => (
              <article key={group.title} className="card">
                <h3>{group.title}</h3>
                <ul className="record-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
