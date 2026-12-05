"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useUser } from "@auth0/nextjs-auth0/client";
import { nav, site } from "@/content/site";
import { Mandala } from "./Mandala";

// Log in / My account link. /auth/* routes are handled by the Auth0 proxy, so
// they use a plain <a> (full page navigation), not next/link. Renders nothing
// while the session is loading so the label doesn't flicker.
function AuthLink({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  const { user, isLoading } = useUser();
  if (isLoading) return null;
  if (user) {
    return (
      <Link href="/account" className={className} onClick={onNavigate}>
        My account
      </Link>
    );
  }
  return (
    <a href="/auth/login?returnTo=/account" className={className}>
      Log in
    </a>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    openBtn.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        openBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand">
          <Image src="/logo.jpg" alt={site.logoAlt} width={52} height={52} priority />
          <span className="brand__text">
            <span className="brand__bn" lang="bn">{site.nameBn}</span>
            <span className="brand__en">{site.name}</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <AuthLink className="header-auth" />
          <Link href="/join" className="btn btn--primary">
            Join us
          </Link>
        </div>

        <button
          ref={openBtn}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen(true)}
        >
          <MenuIcon open={false} />
          <span className="visually-hidden">Open menu</span>
        </button>
      </div>

      <div id="mobile-drawer" className="drawer" hidden={!open} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="drawer__top">
          <button ref={closeBtn} type="button" className="menu-toggle" onClick={close}>
            <MenuIcon open />
            <span className="visually-hidden">Close menu</span>
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/join" className="btn btn--gold" onClick={() => setOpen(false)}>
          Join us
        </Link>
        <AuthLink className="drawer__auth" onNavigate={() => setOpen(false)} />
        <Mandala className="drawer__mandala" />
      </div>
    </header>
  );
}
