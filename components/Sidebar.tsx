import Link from "next/link";
import { bongFest, contact, site } from "@/content/site";

// Site-wide <aside>: sits beside <main> from 1024px up, and stacks below it on smaller screens.
export function Sidebar() {
  const fest = bongFest.latest;
  return (
    <aside className="sidebar" aria-label="About Bengali Adda">
      <section className="side-box side-box--blush" aria-labelledby="side-glance">
        <h2 id="side-glance">
          <span lang="bn" className="side-box__bn">এক নজরে</span>
          <span className="side-box__en">At a glance</span>
        </h2>
        <p className="side-stat">
          <strong>{site.families}</strong> Bengali families in {site.city}
        </p>
        <p>{site.tagline}</p>
      </section>

      <section className="side-box" aria-labelledby="side-fest">
        <h2 id="side-fest">
          <span lang="bn" className="side-box__bn">বং ফেস্ট</span>
          <span className="side-box__en">Bong Fest</span>
        </h2>
        <p>
          <strong>{fest.title}</strong>
          <br />
          {fest.day} {fest.month}, {fest.venue}
        </p>
        <p>{bongFest.next}</p>
        <Link href="/events#bong-fest">All seasons</Link>
      </section>

      <nav className="side-box" aria-labelledby="side-links">
        <h2 id="side-links">
          <span lang="bn" className="side-box__bn">দ্রুত লিঙ্ক</span>
          <span className="side-box__en">Quick links</span>
        </h2>
        <ul className="side-links">
          <li><Link href="/events">Upcoming events</Link></li>
          <li><Link href="/community-work">Community work</Link></li>
          <li><Link href="/guidelines">Community guidelines</Link></li>
          <li><Link href="/join">How to join</Link></li>
        </ul>
      </nav>

      <section className="side-box side-box--gold" aria-labelledby="side-join">
        <h2 id="side-join">
          <span lang="bn" className="side-box__bn">পরিবারে যোগ দিন</span>
          <span className="side-box__en">Join the family</span>
        </h2>
        <p>Familiar faces, a platform for talent and a network of support.</p>
        <Link href="/join" className="btn btn--primary">Join us</Link>
      </section>

      <section className="side-box" aria-labelledby="side-contact">
        <h2 id="side-contact">
          <span lang="bn" className="side-box__bn">যোগাযোগ</span>
          <span className="side-box__en">Contact</span>
        </h2>
        <ul className="side-links">
          <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          <li><a href={contact.facebook}>Facebook</a></li>
          <li><a href={contact.instagram}>Instagram</a></li>
        </ul>
        {contact.placeholder && <p className="side-note">Sample contact details: replace before launch.</p>}
      </section>
    </aside>
  );
}
