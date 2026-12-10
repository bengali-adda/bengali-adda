import type { Metadata } from "next";
import Link from "next/link";
import { DancersDivider } from "@/components/Dividers";
import { PageHead } from "@/components/PageHead";
import { SectionHeading } from "@/components/SectionHeading";
import { contact, matrimonial } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Matrimonial",
  description:
    "A voluntary, confidential family-to-family matrimonial corner for Bengali families in Lucknow.",
  path: "/matrimonial",
});

export default function MatrimonialPage() {
  return (
    <>
      <PageHead bn="শুভ বিবাহ" en="Matrimonial corner" lead={matrimonial.lead} />

      <section className="section" aria-labelledby="how-it-works">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="reading">
            <SectionHeading id="how-it-works" bn="কীভাবে কাজ করে" en="How it works" />
            {matrimonial.placeholder && (
              <p className="note">
                This section is sample content. The committee should confirm how the matrimonial service works,
                and edit it in <code>content/site.ts</code>, before launch.
              </p>
            )}
            {matrimonial.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <ol style={{ paddingLeft: 20, display: "grid", gap: 8, fontSize: 18 }}>
              {matrimonial.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <div className="card">
            <h3>Contact the coordinators</h3>
            {contact.placeholder && (
              <p className="note">These are sample details. Replace them before launch.</p>
            )}
            <ul className="contact-list">
              <li><strong>Email</strong> <a href={`mailto:${contact.email}?subject=Matrimonial%20enquiry`}>{contact.email}</a></li>
              <li><strong>Phone</strong> <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>
            </ul>
            <p style={{ marginTop: 16, fontSize: 15 }}>{matrimonial.disclaimer}</p>
          </div>
        </div>
      </section>

      <DancersDivider />

      <section className="section" aria-labelledby="principles">
        <div className="container">
          <SectionHeading id="principles" bn="আমাদের নীতি" en="Our principles" />
          <div className="grid grid--3">
            {matrimonial.principles.map((p) => (
              <article key={p.title} className="card">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--maroon" aria-labelledby="community">
        <div className="container reading" style={{ textAlign: "center", marginInline: "auto" }}>
          <SectionHeading id="community" bn="জানা-শোনার মধ্যে" en="Within a community you know" center />
          <p>
            Matches are often found through people we already know and trust. New to Bengali Adda?{" "}
            <Link href="/join">Join the family</Link> first, and read our <Link href="/guidelines">guidelines</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
