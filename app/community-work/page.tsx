import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { AlpanaDivider } from "@/components/Dividers";
import { PageHead } from "@/components/PageHead";
import { SectionHeading } from "@/components/SectionHeading";
import { education, humanitarian, welfare } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Community Work",
  description:
    "Beyond celebrations, Bengali Adda preserves Bengali language and literature and is a dependable support system for families in Lucknow.",
  path: "/community-work",
});

export default function CommunityWorkPage() {
  return (
    <>
      <PageHead
        bn="পাশে আছি"
        en="Community work"
        lead="Bengali Adda is not limited to celebrations. We preserve our language and literature, and we strive to be a dependable support system."
      />

      <section className="section" aria-labelledby="education">
        <div className="container">
          <SectionHeading id="education" bn="ভাষা, সাহিত্য ও ঐতিহ্য" en="Education, literature & cultural preservation" />
          <p className="reading">{education.intro}</p>
          <div className="grid grid--2">
            {education.items.map((item) => (
              <article
                key={item.title}
                className="card card--strip"
                style={{ "--accent": "var(--festive-yellow)" } as CSSProperties}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="reading" style={{ marginTop: 24 }}>{education.outro}</p>
        </div>
      </section>

      <AlpanaDivider />

      <section className="section" aria-labelledby="welfare">
        <div className="container">
          <SectionHeading id="welfare" bn="সমাজসেবা" en="Social welfare & community support" />
          <p className="reading">{welfare.intro} Over the years, our members have come together for several meaningful initiatives:</p>
          <div className="grid grid--3">
            {welfare.items.map((item) => (
              <article
                key={item.title}
                className="card card--strip"
                style={{ "--accent": "var(--festive-orange)" } as CSSProperties}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="reading" style={{ marginTop: 24 }}>{welfare.outro}</p>
        </div>
      </section>

      <section className="section section--maroon" aria-labelledby="humanitarian">
        <div className="container reading">
          <SectionHeading id="humanitarian" bn="মানবিকতার পক্ষে" en={humanitarian.title} />
          <p>{humanitarian.text}</p>
        </div>
      </section>
    </>
  );
}
