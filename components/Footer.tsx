import Image from "next/image";
import Link from "next/link";
import { contact, nav, site } from "@/content/site";
import { AlpanaDivider } from "./Dividers";

export function Footer() {
  return (
    <footer className="site-footer">
      <AlpanaDivider />
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <Image src="/logo.jpg" alt={site.logoAlt} width={72} height={72} />
              <div>
                <p style={{ margin: 0, fontFamily: "var(--f-display-bn)", fontSize: 22, color: "var(--gold)" }} lang="bn">
                  {site.nameBn}
                </p>
                <p style={{ margin: 0 }}>
                  {site.name} · {site.org}
                </p>
              </div>
            </div>
            <p style={{ marginTop: 16, maxWidth: "44ch" }}>{site.tagline}</p>
          </div>
          <div>
            <h2>Explore</h2>
            <ul className="footer-links">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/join">Join us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul className="footer-links">
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.facebook}>Facebook</a></li>
              <li><a href={contact.instagram}>Instagram</a></li>
            </ul>
            {contact.placeholder && <p style={{ fontSize: 13, opacity: 0.8 }}>Sample contact details: replace before launch.</p>}
          </div>
        </div>
        <div className="footer-bottom">
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} {site.org}. One Bengali, standing beside another.
          </p>
          <p className="footer-credit">
            Developed by{" "}
            <a href="https://d4rkr0n1n.github.io/" target="_blank" rel="noopener noreferrer">
              Mridul Roy
            </a>{" "}
            with <span role="img" aria-label="love">❤️</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
