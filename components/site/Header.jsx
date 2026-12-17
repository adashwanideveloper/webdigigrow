"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { business, whatsappLink } from "@/data/business";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";

const links = [
  { href: "/offshore-development-india", label: "Worldwide" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" }
];

const servicePaths = new Set([...services.map((s) => s.path), ...solutions.map((s) => s.path), "/services"]);

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // The mobile menu is only built the first time it is opened, which keeps
  // it out of every page's initial HTML.
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const navRef = useRef(null);
  // A soft pill slides under whichever menu link the mouse is over.
  const [pill, setPill] = useState(null);

  const movePill = (event) => {
    const link = event.target.closest(".nav__link");
    if (!link || !navRef.current) return;
    // The pill is placed inside the header row (the nav itself is not positioned).
    const nav = navRef.current.parentElement.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    setPill({ x: box.left - nav.left, w: box.width });
  };

  // A thin border appears under the header once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = (href) => (pathname === href ? "page" : undefined);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container site-header__inner">
          <Link href="/" className="site-header__brand" aria-label="WebDigiGrow home">
            <Logo height={48} priority />
          </Link>

          <nav className="nav" aria-label="Main" ref={navRef} onMouseOver={movePill} onMouseLeave={() => setPill(null)}>
            <span
              className={`nav__pill${pill ? " is-on" : ""}`}
              style={pill ? { "--x": `${pill.x}px`, "--w": `${pill.w}px` } : undefined}
              aria-hidden="true"
            />
            <div className="nav__item">
              <Link
                href="/services"
                className={`nav__link${servicePaths.has(pathname) ? " is-active" : ""}`}
                aria-current={current("/services")}
              >
                Services <Icon name="chevronDown" size={16} />
              </Link>
              <div className="mega">
                <div className="mega__main">
                  {services.map((s) => (
                    <Link key={s.path} href={s.path} className={`mega__link${s.featured ? " mega__link--featured" : ""}`}>
                      <span className="mega__icon">
                        <Icon name={s.icon} size={20} />
                      </span>
                      <span>
                        <strong>{s.name}</strong>
                        <small>{s.menuNote}</small>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="mega__side">
                  <p className="mega__label">Solutions</p>
                  {solutions.map((s) => (
                    <Link key={s.path} href={s.path} className="mega__mini">
                      <Icon name={s.icon} size={16} /> {s.name}
                    </Link>
                  ))}
                </div>
                <Link href="/get-a-quote" className="mega__promo">
                  <svg viewBox="0 0 120 84" className="mega__art" aria-hidden="true">
                    <rect x="14" y="8" width="62" height="72" rx="10" fill="#fff" />
                    <rect x="32" y="3" width="26" height="12" rx="5" fill="#188038" />
                    <rect x="24" y="26" width="10" height="10" rx="3" fill="#ceead6" />
                    <path d="M26.5 31l2.4 2.4 4.2-4.6" fill="none" stroke="#188038" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="40" y="28" width="28" height="6" rx="3" fill="#d3e3fd" />
                    <rect x="24" y="44" width="10" height="10" rx="3" fill="#ceead6" />
                    <path d="M26.5 49l2.4 2.4 4.2-4.6" fill="none" stroke="#188038" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="40" y="46" width="22" height="6" rx="3" fill="#d3e3fd" />
                    <rect x="24" y="62" width="10" height="10" rx="3" fill="#e8eaed" />
                    <rect x="40" y="64" width="26" height="6" rx="3" fill="#e8eaed" />
                    <circle className="mega__art-badge" cx="92" cy="58" r="17" fill="#0b57d0" />
                    <path className="mega__art-arrow" d="M85 58h13m-5-5l5 5-5 5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="100" cy="18" r="4" fill="#fbbc04" />
                    <path d="M104 30l3 3m0-3l-3 3" stroke="#0b57d0" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <span>
                    <strong>Not sure what you need?</strong>
                    <small>Answer a few questions and get a plan and a fixed quote. It takes two minutes.</small>
                  </span>
                  <span className="mega__promo-go">
                    Plan my project <Icon name="arrowRight" size={16} />
                  </span>
                </Link>
              </div>
            </div>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="nav__link" aria-current={current(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-call" href={`tel:${business.phone}`}>
              <span className="header-call__icon">
                <Icon name="phone" size={16} />
              </span>
              <span className="header-call__text">
                <small>Call us</small>
                {business.phoneDisplay}
              </span>
            </a>
            <a className="btn btn--wa btn--sm header-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp
            </a>
            <button type="button" className="btn btn--grad btn--sm header-quote" data-quote>
              Get a free quote <Icon name="arrowRight" size={16} />
            </button>
            <a className="header-icon header-icon--call" href={`tel:${business.phone}`} aria-label={`Call ${business.phoneDisplay}`}>
              <Icon name="phone" size={20} />
            </a>
            <a
              className="header-icon header-icon--wa"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${business.phoneDisplay}`}
            >
              <Icon name="whatsapp" size={20} />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="site-drawer"
              onClick={() => {
                if (!mounted) flushSync(() => setMounted(true));
                requestAnimationFrame(() => setOpen(true));
              }}
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      <div id="site-drawer" className={`drawer${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <button type="button" className="drawer__backdrop" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)} />
        {mounted ? (
        <div className="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer__head">
            <Link href="/" aria-label="WebDigiGrow home">
              <Logo height={38} />
            </Link>
            <button type="button" className="menu-toggle" style={{ display: "grid" }} aria-label="Close menu" onClick={() => setOpen(false)}>
              <Icon name="close" size={22} />
            </button>
          </div>
          <nav className="drawer__nav" aria-label="Mobile">
            <Link href="/" aria-current={current("/")}>
              Home
            </Link>
            <details open={servicePaths.has(pathname)}>
              <summary>
                Services <Icon name="chevronDown" size={18} />
              </summary>
              <div className="drawer__sub">
                {services.map((s) => (
                  <Link key={s.path} href={s.path} aria-current={current(s.path)}>
                    <Icon name={s.icon} size={18} /> {s.name}
                  </Link>
                ))}
                <Link href="/services" aria-current={current("/services")}>
                  <Icon name="arrowRight" size={18} /> All services
                </Link>
              </div>
            </details>
            <details open={solutions.some((s) => s.path === pathname)}>
              <summary>
                Solutions <Icon name="chevronDown" size={18} />
              </summary>
              <div className="drawer__sub">
                {solutions.map((s) => (
                  <Link key={s.path} href={s.path} aria-current={current(s.path)}>
                    <Icon name={s.icon} size={18} /> {s.name}
                  </Link>
                ))}
              </div>
            </details>
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="drawer__foot">
            <button type="button" className="btn btn--grad btn--block" data-quote onClick={() => setOpen(false)}>
              Get a free quote
            </button>
            <a className="btn btn--ghost btn--block" href={`tel:${business.phone}`}>
              <Icon name="phone" size={18} /> {business.phoneDisplay}
            </a>
            <a className="btn btn--wa btn--block" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={18} /> WhatsApp {business.phoneDisplay}
            </a>
            <p>{business.serviceAreaLabel}</p>
          </div>
        </div>
        ) : null}
      </div>
    </>
  );
}
