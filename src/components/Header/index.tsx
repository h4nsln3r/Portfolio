import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import gsap from "gsap";
import { setSpaceScrollLocked } from "../../hooks/useSpaceScroll";
import "./header.scss";

const reduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `menu-overlay__link ${isActive ? "menu-overlay__link--active" : ""}`;

const setScrollLocked = (locked: boolean) => {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  setSpaceScrollLocked(locked);
};

const Header = () => {
  const { pathname } = useLocation();
  const isStart = pathname === "/";
  const [open, setOpen] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 })
        .fromTo(
          overlay,
          { "--menu-r": "0vmax" },
          { "--menu-r": "150vmax", duration: reduced ? 0.2 : 0.9, ease: "power4.inOut" },
          0
        )
        .fromTo(
          "[data-menu-item]",
          { yPercent: 115, rotate: 4 },
          {
            yPercent: 0,
            rotate: 0,
            duration: reduced ? 0.2 : 0.75,
            stagger: reduced ? 0 : 0.07,
            ease: "power3.out",
          },
          reduced ? 0 : 0.4
        );
      tlRef.current = tl;
    }, overlay);

    return () => ctx.revert();
  }, [isStart]);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;

    if (open) {
      setScrollLocked(true);
      tl.timeScale(1).play();
    } else {
      setScrollLocked(false);
      tl.timeScale(1.6).reverse();
    }
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => setScrollLocked(false), []);

  const close = () => {
    // Unlock synchronously so Lenis can handle anchor clicks in the same event.
    setScrollLocked(false);
    setOpen(false);
  };

  const links = isStart
    ? [
        { href: "#work", label: "Projekt" },
        { href: "#about", label: "Om mig" },
        { href: "#contact", label: "Kontakt" },
      ]
    : [];

  const routes = [
    ...(isStart ? [] : [{ to: "/", label: "Hem" }]),
    { to: "/profil", label: "Profil" },
    { to: "/cv", label: "CV" },
    { to: "/brev", label: "Personligt brev" },
  ];

  return (
    <header className={`header ${isStart ? "header--overlay" : ""}`}>
      <div className="header__brand">
        <p className="header__eyebrow">Portfolio 2026</p>
        <Link to="/" className="header__title-link">
          <h1 className="header__title">Hannes Linnér</h1>
        </Link>
      </div>

      <button
        ref={toggleRef}
        type="button"
        className={`menu-toggle ${open ? "menu-toggle--open" : ""}`}
        aria-label={open ? "Stäng meny" : "Öppna meny"}
        aria-expanded={open}
        aria-controls="main-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="menu-toggle__icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        ref={overlayRef}
        id="main-menu"
        className="menu-overlay"
        aria-hidden={!open}
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <div className="menu-overlay__glow" aria-hidden="true" />
        <nav className="menu-overlay__nav" aria-label="Main navigation">
          <ul>
            {links.map((l) => (
              <li key={l.href} className="menu-overlay__item">
                <a
                  href={l.href}
                  className="menu-overlay__link"
                  data-menu-item
                  tabIndex={open ? 0 : -1}
                  onClick={close}
                >
                  {l.label}
                </a>
              </li>
            ))}
            {routes.map((r) => (
              <li key={r.to} className="menu-overlay__item">
                <NavLink
                  to={r.to}
                  end={r.to === "/"}
                  className={navLinkClass}
                  data-menu-item
                  tabIndex={open ? 0 : -1}
                  onClick={close}
                >
                  {r.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
