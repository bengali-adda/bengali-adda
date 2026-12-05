import type { Metadata } from "next";
import Link from "next/link";
import { AlpanaDivider, DancersDivider } from "@/components/Dividers";
import { PageHead } from "@/components/PageHead";
import { SectionHeading } from "@/components/SectionHeading";
import { about, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Our Journey",
  description:
    "From a simple Facebook post to a family of more than 850 Bengali families in Lucknow: the story of Bengali Adda.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHead bn="আমাদের পথচলা" en="Our journey" lead={about.intro} />

      <section className="section" aria-labelledby="story">
        <div className="container reading">
          <SectionHeading id="story" bn="শুরুর কথা" en="How it began" />
          <p>{about.story[0]}</p>
          <blockquote className="note" style={{ margin: "0 0 24px", fontSize: 20, fontFamily: "var(--font-display)" }}>
            &ldquo;{about.question}&rdquo;
          </blockquote>
          {about.story.slice(1).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </section>

      <AlpanaDivider />

      <section className="section" aria-labelledby="principles">
        <div className="container reading">
          <SectionHeading id="principles" bn="আমাদের মূলনীতি" en="Founding principles" />
          <ol className="principles">
            {about.principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--maroon" aria-labelledby="belonging">
        <div className="container reading">
          <SectionHeading id="belonging" bn="জানা-শোনা" en="A growing sense of belonging" />
          {about.belonging.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <blockquote className="quote" style={{ marginTop: 32 }}>
            <p lang="bn">{about.quoteBn}</p>
            <p className="quote__translit">&ldquo;{about.quote}&rdquo;</p>
          </blockquote>
        </div>
      </section>

      <section className="section" aria-labelledby="vision">
        <div className="container reading">
          <SectionHeading id="vision" bn="আমাদের লক্ষ্য" en="Our vision: growing together, not apart" />
          {about.vision.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="note"><strong>{about.visionPledge}</strong></p>
        </div>
      </section>

      <DancersDivider />

      <section className="section" aria-labelledby="more">
        <div className="container reading">
          <SectionHeading id="more" bn="শুধু একটা দল নয়" en="More than just a group" />
          {about.moreThanAGroup.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="pairs">
            {about.pairs.map(([not, but]) => (
              <p key={not}>
                Not about {not}, but <strong>{but}</strong>.
              </p>
            ))}
          </div>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 25, color: "var(--heading)" }}>
            {about.closing}
          </p>
          <p>{site.name}: {site.tagline}</p>
          <Link href="/join" className="btn btn--primary">Join the family</Link>
        </div>
      </section>
    </>
  );
}
