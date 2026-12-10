import type { Metadata } from "next";
import Link from "next/link";
import { DancersDivider } from "@/components/Dividers";
import { PageHead } from "@/components/PageHead";
import { SectionHeading } from "@/components/SectionHeading";
import { audiences, contact, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Join Us",
  description:
    "Wherever a Bengali may be in Lucknow, there is a community they can turn to. Find out how to join Bengali Adda.",
  path: "/join",
});

export default function JoinPage() {
  return (
    <>
      <PageHead
        bn="আসুন, আড্ডা দিই"
        en="Join the family"
        lead={`Wherever a Bengali may be in ${site.city}, there is a community they can turn to.`}
      />

      <section className="section" aria-labelledby="for-you">
        <div className="container">
          <SectionHeading id="for-you" bn="সবার জন্য" en="Who Bengali Adda is for" />
          <div className="grid grid--2">
            {audiences.map((a) => (
              <article key={a.title} className="card">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DancersDivider />

      <section className="section" aria-labelledby="how">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="reading">
            <SectionHeading id="how" bn="কীভাবে যোগ দেবেন" en="How to join" />
            <ol style={{ paddingLeft: 20, display: "grid", gap: 8, fontSize: 18 }}>
              <li>Get in touch using the details here, or through a member you know.</li>
              <li>Join our WhatsApp group for community updates and event information.</li>
              <li>
                Read the <Link href="/guidelines">community guidelines</Link> so the group stays warm and clutter-free.
              </li>
              <li>Come along to the next adda, celebration or event, and bring the family!</li>
            </ol>
          </div>
          <div className="card">
            <h3>Contact</h3>
            {contact.placeholder && (
              <p className="note">These are sample details. Replace them in <code>content/site.ts</code> before launch.</p>
            )}
            <ul className="contact-list">
              <li><strong>Email</strong> <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><strong>Phone</strong> <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>
              <li><strong>WhatsApp</strong> <a href={contact.whatsapp}>Request to join the group</a></li>
              <li><strong>Social</strong> <a href={contact.facebook}>Facebook</a> · <a href={contact.instagram}>Instagram</a></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--blush" aria-labelledby="support">
        <div className="container reading" style={{ textAlign: "center", marginInline: "auto" }}>
          <SectionHeading id="support" bn="একে অপরের পাশে" en="One Bengali, standing beside another" center />
          <p>
            Every programme, every donation drive, every cultural evening and every friendship adds another
            chapter to this journey. Come and be part of the next one.
          </p>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 25, color: "var(--heading)" }}>{site.tagline}</p>
        </div>
      </section>
    </>
  );
}
