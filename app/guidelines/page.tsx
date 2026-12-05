import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { rules } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Community Guidelines",
  description:
    "A few simple rules that keep the Bengali Adda WhatsApp group warm, useful and clutter-free.",
  path: "/guidelines",
});

export default function GuidelinesPage() {
  return (
    <>
      <PageHead
        bn="আড্ডার নিয়মকানুন"
        en={rules.title}
        lead="A few simple rules to keep our WhatsApp group warm, useful and clutter-free."
      />

      <section className="section" aria-label="Rules">
        <div className="container reading">
          <ol className="rules">
            {rules.items.map((r) => (
              <li key={r.title} className="card">
                <h3 style={{ fontSize: 22 }}>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 32, fontSize: 18, textAlign: "center" }}>
            <span aria-hidden="true">🙏 </span>
            {rules.closing}
            <span aria-hidden="true"> 🤗</span>
          </p>
        </div>
      </section>
    </>
  );
}
