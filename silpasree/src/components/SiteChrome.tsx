"use client";

import Link from "next/link";
import { Menu, X, ArrowUpRight, ArrowUp } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({
  activePath,
  variant = "sub",
}: {
  activePath: string;
  variant?: "hero" | "sub";
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={variant === "hero" ? "site-header" : "sub-header"}>
      <Link
        className="brand"
        href="/"
        aria-label="Silpasree Engineers and Constructions Home"
        onClick={() => setMenuOpen(false)}
      >
        <img
          className="brand-logo"
          src="/logo.png"
          alt="Silpasree Engineers and Constructions Logo"
        />
      </Link>

      <button
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav
        className={menuOpen ? "main-nav open" : "main-nav"}
        aria-label="Main navigation"
      >
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={activePath === item.href ? "active-link" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link
          className="nav-cta mobile-only-cta"
          href="/contact"
          onClick={() => setMenuOpen(false)}
        >
          Let&apos;s talk <ArrowUpRight size={14} />
        </Link>
      </nav>

      <Link className="nav-cta desktop-only-cta" href="/contact">
        Let&apos;s talk <ArrowUpRight size={14} />
      </Link>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <Link
          className="brand footer-brand"
          href="/"
          aria-label="Silpasree Engineers and Constructions Home"
        >
          <img
            className="brand-logo"
            src="/logo.png"
            alt="Silpasree Engineers and Constructions"
          />
        </Link>
        <p className="footer-tagline">
          Building Dreams. Preserving Traditions.
          <br />
          Creating Legacies.
        </p>
        <div className="footer-nav-links">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <a className="back-top" href="#top">
          BACK TO TOP <ArrowUp size={13} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Silpasree Engineers and Constructions · Est. 1985</span>
        <span>Meenangadi Post, Wayanad, Kerala</span>
        <span>Where Tradition Meets Engineering Excellence.</span>
      </div>
    </footer>
  );
}
