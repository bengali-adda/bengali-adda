import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { AlpanaDivider, DancersDivider, Scallop } from "@/components/Dividers";
import { accentVar } from "@/components/EventCard";
import { Mandala } from "@/components/Mandala";
import { SectionHeading } from "@/components/SectionHeading";
import { about, bongFest, pillars, site } from "@/content/site";

export default function Home() {
  const fest = bongFest.latest;
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Mandala className="hero__mandala" />
        <div className="container hero__content">
          <h1 id="hero-title">
            <span lang="bn" style={{ display: "block" }}>
              আসুন, আড্ডা দিই
            </span>
            <span className="hero__en">Come, let&rsquo;s talk. Welcome to {site.name}.</span>
          </h1>
          <p className="hero__lead">
            A family of Bengalis in {site.city}, coming together for adda, culture, festivals and
            standing beside one another. {site.tagline}
          </p>
          <div className="btn-row">
            <Link href="/join" className="btn btn--primary">Join the family</Link>
            <Link href="/about" className="btn btn--secondary">Our journey</Link>
          </div>
          <p className="hero__stat">
            <strong>{site.families}</strong> Bengali families in {site.city}
          </p>
        </div>
        <Scallop />
      </section>

      <section className="section" aria-labelledby="what-is">
        <div className="container split">
          <div className="reading">
            <SectionHeading id="what-is" bn="আড্ডা কী?" en="What is Bengali Adda" />
            <p style={{ fontSize: 18 }}>{about.intro}</p>
            <p>
              It began with a simple question:{" "}
              <em>&ldquo;{about.question}&rdquo;</em>
            </p>
            <p>{about.story[1]}</p>
            <p>{about.story[3]}</p>
            <Link href="/about">Read our story</Link>
          </div>
          <div className="ring-frame" aria-hidden="true">
            <Image src="/logo.jpg" alt="" width={260} height={260} />
          </div>
        </div>
      </section>

      <AlpanaDivider />

      <section className="section" aria-labelledby="what-we-do">
        <div className="container">
          <SectionHeading id="what-we-do" bn="আমরা যা করি" en="What we do" center />
          <div className="grid grid--3">
            {pillars.map((p) => (
              <Link
                key={p.title}
                href={p.href}
                className="card card--strip"
                style={{ "--accent": accentVar(p.accent) } as CSSProperties}
              >
                <span className="card__bn" lang="bn">{p.titleBn}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="card__more" aria-hidden="true">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--maroon" aria-labelledby="bong-fest">
        <div className="container split">
          <div>
            <SectionHeading id="bong-fest" bn="বং ফেস্ট" en="Our signature festival" />
            <p>{bongFest.intro}</p>
            <h3>
              {fest.title}: {fest.day} {fest.month}
            </h3>
            <p>
              Our latest edition at {fest.venue}, with performances, the Rupolōkhi Fashion Show,
              Dhunuchi and Dhak, and a live concert by Ananya Sarkar and her group from Kolkata.
            </p>
            <p><strong>{bongFest.next}</strong></p>
            <Link href="/events#bong-fest" className="btn btn--primary">See all seasons</Link>
          </div>
          <ul className="highlights" aria-label={`${fest.title} highlights`}>
            {fest.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </section>

      <DancersDivider />

      <section className="section" aria-labelledby="belong">
        <div className="container">
          <h2 id="belong" className="visually-hidden">Belonging</h2>
          <blockquote className="quote">
            <p lang="bn">{about.quoteBn}</p>
            <p className="quote__translit">
              &ldquo;{about.quote}&rdquo; Wherever you go in {site.city}, you&rsquo;ll find someone you know.
            </p>
          </blockquote>
        </div>
      </section>

      <section className="section section--gold" aria-labelledby="join">
        <div className="container" style={{ textAlign: "center" }}>
          <SectionHeading id="join" bn="পরিবারে যোগ দিন" en="Join the family" center />
          <p style={{ maxWidth: "60ch", margin: "0 auto 24px", fontSize: 18 }}>
            New to {site.city}, or been here for years? Bengali Adda offers familiar faces, a platform
            for talent and a network of friendship and support.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/join" className="btn btn--primary">How to join</Link>
            <Link href="/guidelines" className="btn btn--secondary">Community guidelines</Link>
          </div>
        </div>
      </section>
    </>
  );
}
