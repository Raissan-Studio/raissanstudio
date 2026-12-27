"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const links = [
  { href: "/proyek", label: "Proyek" },
  { href: "/layanan", label: "Layanan" },
  { href: "/tentang", label: "Tentang" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) {
      toggleRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const panel = panelRef.current;
    const toggle = toggleRef.current;
    const focusables = () => [
      ...(toggle ? [toggle] : []),
      ...(panel
        ? Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))
        : []),
    ];

    focusables()[1]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key === "Tab") {
        const items = focusables();
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        closeMenu(false);
      }
    };

    const onPopState = () => closeMenu(false);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    window.addEventListener("popstate", onPopState);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("popstate", onPopState);
    };
  }, [menuOpen, closeMenu]);

  return (
    <header className={`nav${scrolled ? " nav-scrolled" : ""}`}>
      <div className="site-container">
        <div className="nav-inner">
          <Link
            href="/"
            className="nav-brand"
            aria-label="Raissan Studio, ke beranda"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/logo.svg"
              alt=""
              width={40}
              height={40}
              className="nav-logo"
              priority
            />
            <span className="nav-wordmark">Raissan Studio</span>
          </Link>

          <nav className="nav-desktop" aria-label="Navigasi utama">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="nav-desktop-link">
                {link.label}
              </Link>
            ))}
            <Link href="/kontak" className="btn btn-primary nav-cta">
              Ngobrol yuk
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="menu-hp"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-toggle-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        id="menu-hp"
        ref={panelRef}
        className={`nav-panel${menuOpen ? " is-open" : ""}`}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
      >
        <nav className="site-container nav-panel-inner" aria-label="Navigasi HP">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-panel-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/kontak"
            className="btn btn-primary nav-panel-cta"
            onClick={() => setMenuOpen(false)}
          >
            Ngobrol yuk
          </Link>
        </nav>
      </div>
    </header>
  );
}
