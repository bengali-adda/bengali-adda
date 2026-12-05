import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { AlpanaDivider, DancersDivider } from "@/components/Dividers";
import { EventCard } from "@/components/EventCard";
import { PageHead } from "@/components/PageHead";
import { SectionHeading } from "@/components/SectionHeading";
import { bongFest, culture, gatherings, tours } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Events",
  description:
    "Bong Fest, Durga Puja, cultural programmes, gatherings and group tours: five years of Bengali Adda events in Lucknow.",
  path: "/events",
});

export default function EventsPage() {
  const fest = bongFest.latest;
  return (
    <>
      <PageHead
        bn="অনুষ্ঠান ও উৎসব"
        en="Events & celebrations"
        lead="Over the past five years, Bengali Adda has organised numerous cultural programmes, celebrations and group tours. Each has helped build a more connected and supportive community."
      />

      <section className="section" aria-labelledby="bong-fest">
        <div className="container">
          <SectionHeading id="bong-fest" bn="বং ফেস্ট" en="Bong Fest: our signature festival" />
          <div className="split" style={{ alignItems: "start" }}>
            <div className="reading">
              <p>{bongFest.intro}</p>
              <p>{bongFest.history}</p>
              <p>{bongFest.belief}</p>
            </div>
            <article className="card card--strip" style={{ "--accent": "var(--festive-red)" } as CSSProperties}>
              <div className="card__head">
                <div>
                  <span className="tag tag--light-text">Latest edition</span>
                  <h3 style={{ marginTop: 12 }}>{fest.title}</h3>
                  <p className="card__meta">{fest.venue}</p>
                </div>
                <div className="ring-badge" aria-label={`${fest.day} ${fest.month}`}>
                  <span className="ring-badge__day">{fest.day}</span>
                  <span className="ring-badge__month">{fest.month}</span>
                </div>
              </div>
              <ul style={{ paddingLeft: 20, margin: "8px 0 16px" }}>
                {fest.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="note" style={{ margin: 0 }}><strong>{bongFest.next}</strong></p>
            </article>
          </div>
        </div>
      </section>

      <AlpanaDivider />

      <section className="section" aria-labelledby="culture">
        <div className="container">
          <SectionHeading id="culture" bn="সংস্কৃতি ও সঙ্গীত" en="Cultural celebrations & musical evenings" />
          <p className="reading">
            Culture has always been at the heart of Bengali Adda. These celebrations created a platform where
            established performers and emerging talents could connect with an appreciative audience.
          </p>
          <div className="grid grid--3">
            {culture.map((e) => (
              <EventCard key={e.title} item={e} />
            ))}
          </div>
        </div>
      </section>

      <DancersDivider />

      <section className="section" aria-labelledby="gatherings">
        <div className="container">
          <SectionHeading id="gatherings" bn="উৎসব ও মিলন" en="Festivals, family gatherings & bonding" />
          <p className="reading">
            Some of our most cherished memories have been created outside formal programmes. These activities
            have turned acquaintances into friendships, and friendships into lasting family connections.
          </p>
          <div className="grid grid--2">
            {gatherings.map((e) => (
              <EventCard key={e.title} item={e} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--maroon" aria-labelledby="tours">
        <div className="container">
          <SectionHeading id="tours" bn="একসাথে ভ্রমণ" en="Exploring together: group tours" />
          <p className="reading">
            Group tours offer members and their families the chance to travel, relax and create shared
            memories. Beyond sightseeing, these journeys have built friendships across generations.
          </p>
          <div className="grid grid--3">
            {tours.map((e) => (
              <EventCard key={e.title} item={e} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
