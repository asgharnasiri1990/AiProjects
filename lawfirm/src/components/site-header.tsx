"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuthModal } from "@/components/auth-modal";
import { Icon } from "@/components/icons";
import { useLang } from "@/lib/lang";
import { useAppState } from "@/lib/store";

export function SiteHeader() {
  const { dict, lang, setLang } = useLang();
  const { user } = useAppState();
  const { openAuth } = useAuthModal();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/specialties", label: dict.nav.specialties },
    { href: "/team", label: dict.nav.team },
    { href: "/cases", label: dict.nav.cases },
    { href: "/about", label: dict.nav.about },
    { href: "/contact", label: dict.nav.contact },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`head ${menuOpen ? "menu-open" : ""}`}>
      <div className="wrap">
        <Link className="brand" href="/" aria-label={dict.brand.name}>
          <span className="mark">{lang === "fa" ? "ح" : "H"}</span>
          <span>
            <b>{dict.brand.name}</b>
            <span className="latin">{dict.brand.latin}</span>
          </span>
        </Link>

        <nav className="nav" aria-label="primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={isActive(link.href) ? "on" : ""}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="head-actions">
          <div className="lang" role="group" aria-label="language">
            <button type="button" className={lang === "fa" ? "on" : ""} onClick={() => setLang("fa")}>
              فا
            </button>
            <span>/</span>
            <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>
              EN
            </button>
          </div>

          {user ? (
            <Link className="user-chip" href="/panel">
              <span className="chip-avatar">
                <Icon name="user" />
              </span>
              <span className="chip-name">{user.name || user.phone}</span>
            </Link>
          ) : (
            <button type="button" className="btn btn-ghost login-btn" onClick={() => openAuth()}>
              {dict.actions.login}
            </button>
          )}

          <Link className="btn btn-gold head-book" href="/booking">
            {dict.actions.book}
          </Link>

          <button
            type="button"
            className="burger"
            aria-label="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "on" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/booking" onClick={() => setMenuOpen(false)}>
            {dict.actions.book}
          </Link>
          {user ? (
            <Link href="/panel" onClick={() => setMenuOpen(false)}>
              {dict.actions.panel}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openAuth();
              }}
            >
              {dict.actions.login}
            </button>
          )}
        </div>
      )}
    </header>
  );
}
