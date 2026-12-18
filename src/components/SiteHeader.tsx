"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookmarkButton } from "./BookmarkButton";

const links = [
  { href: "/learn/", label: "Learn" },
  { href: "/encyclopedia/", label: "Encyclopedia" },
  { href: "/scientists/", label: "Scientists" },
  { href: "/research/", label: "Research" },
  { href: "/research-ops/", label: "Research ops" },
  { href: "/simulations/", label: "Simulations" },
  { href: "/anatomy/", label: "Anatomy" },
  { href: "/search/", label: "Search" },
  { href: "/platform/", label: "Platform" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="20" height="20" fill="none">
              <path
                d="M7 5c7 1 13 1 18 0M7 27c7-1 13-1 18 0M7 16c8 0 12 0 18 0"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path d="M7 8.2c4 2.5 7 2.5 11 0M7 23.8c4-2.5 7-2.5 11 0M11 5.4v21M16 7v18M21 5.4v21"
                stroke="currentColor"
                strokeOpacity=".45"
                strokeWidth="1"
              />
            </svg>
          </span>
          <span>Biotech <span className="muted">/ Longevity</span></span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <BookmarkButton />
          <Link className="btn btn-ghost" href="/search/">Search</Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className={`mobile-nav ${open ? "is-open" : ""}`} aria-label="Mobile">
        <div className="shell">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
        </div>
      </nav>
    </header>
  );
}