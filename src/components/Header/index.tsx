import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { setSpaceScrollLocked } from "../../hooks/useSpaceScroll";
import { MENU_PLANET_IDS, getPlanets } from "../SolarSystem/bodies";
import { requestLanding, requestOverview } from "../SolarSystem/landing";
import { LANGUAGES, useLang, type Lang } from "../../i18n/language";
import "./header.scss";

const reduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const copy: Record<
  Lang,
  {
    role: string;
    open: string;
    close: string;
    nav: string;
    language: string;
    space: string;
    cv: string;
    cvLabel: string;
  }
> = {
  sv: {
    role: "Webbutvecklare",
    open: "Öppna meny",
    close: "Stäng meny",
    nav: "Huvudmeny",
    language: "Språk",
    space: "Rymden",
    cv: "CV",
    cvLabel: "Öppna CV",
  },
  en: {
    role: "Web Developer",
    open: "Open menu",
    close: "Close menu",
    nav: "Main navigation",
    language: "Language",
    space: "Space",
    cv: "CV",
    cvLabel: "Open CV",
  },
};

const setScrollLocked = (locked: boolean) => {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  setSpaceScrollLocked(locked);
};

const Header = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { lang, setLang } = useLang();
  const t = copy[lang];
  const isStart = pathname === "/";
  const isCv = pathname === "/cv";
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

  const menuPlanets = getPlanets(lang).filter((planet) => MENU_PLANET_IDS.includes(planet.id));

  const goToPlanet = (id: string) => {
    close();
    if (!isStart) navigate("/");
    requestLanding(id);
  };

  const goToSpace = () => {
    close();
    if (!isStart) navigate("/");
    requestOverview();
  };

  return (
    <header className={`header ${isStart ? "header--overlay" : ""}`}>
      <div className="header__brand">
        <Link to="/" className="header__title-link">
          <p className="header__title">
            <span className="header__name">Hannes Linnér</span>
            <span>{t.role}</span>
            <span>Malmö</span>
          </p>
        </Link>
      </div>

      <Link
        to="/cv"
        className={`header__cv ${isCv ? "header__cv--active" : ""} ${open ? "header__cv--hidden" : ""}`}
        aria-label={t.cvLabel}
        aria-current={isCv ? "page" : undefined}
      >
        {t.cv}
      </Link>

      <button
        ref={toggleRef}
        type="button"
        className={`menu-toggle ${open ? "menu-toggle--open" : ""}`}
        aria-label={open ? t.close : t.open}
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
        <nav className="menu-overlay__nav" aria-label={t.nav}>
          <ul>
            <li className="menu-overlay__item">
              <button
                type="button"
                className={`menu-overlay__link ${isStart ? "menu-overlay__link--active" : ""}`}
                style={{ "--planet-glow": "#dbe7ff" } as CSSProperties}
                data-menu-item
                tabIndex={open ? 0 : -1}
                aria-current={isStart ? "page" : undefined}
                onClick={goToSpace}
              >
                <span className="menu-overlay__dot" aria-hidden="true" />
                {t.space}
              </button>
            </li>
            {menuPlanets.map((planet) => (
              <li key={planet.id} className="menu-overlay__item">
                <button
                  type="button"
                  className="menu-overlay__link"
                  style={{ "--planet-glow": planet.glow } as CSSProperties}
                  data-menu-item
                  tabIndex={open ? 0 : -1}
                  onClick={() => goToPlanet(planet.id)}
                >
                  <span className="menu-overlay__dot" aria-hidden="true" />
                  {planet.name}
                </button>
              </li>
            ))}
          </ul>

          <div className="menu-overlay__lang-wrap">
            <div className="menu-overlay__lang" role="group" aria-label={t.language} data-menu-item>
              {LANGUAGES.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  lang={option.code}
                  className={`menu-overlay__lang-option ${
                    lang === option.code ? "menu-overlay__lang-option--active" : ""
                  }`}
                  aria-pressed={lang === option.code}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setLang(option.code)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
