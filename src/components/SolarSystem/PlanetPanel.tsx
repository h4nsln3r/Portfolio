import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import type { CelestialBody, Project } from "./bodies";
import Resume from "../../pages/Resume";
import { useLang, type Lang } from "../../i18n/language";
import AlpineScene from "./AlpineScene";
import PlanetAmbience from "./PlanetAmbience";

const copy: Record<
  Lang,
  { back: string; descend: string; range: string; zoom: string; summit: string }
> = {
  sv: {
    back: "Tillbaka till rymden",
    descend: "Ner från toppen",
    range: "Projektberg",
    zoom: "Zooma till",
    summit: "på toppen",
  },
  en: {
    back: "Back to space",
    descend: "Down from the peak",
    range: "Project mountains",
    zoom: "Zoom to",
    summit: "on the summit",
  },
};

type PlanetPanelProps = {
  body: CelestialBody;
  closing: boolean;
  onClose: () => void;
};

type AlpineProjectsProps = {
  projects: Project[];
  title: string;
  tagline: string;
  closing: boolean;
};

const AlpineProjects = ({
  projects,
  title,
  tagline,
  closing,
}: AlpineProjectsProps) => {
  const t = copy[useLang().lang];
  const [focused, setFocused] = useState<number | null>(null);
  const project = focused === null ? null : projects[focused];
  const zoomed = focused !== null;

  const panX =
    focused === null ? "0%" : `${((projects.length - 1) / 2 - focused) * 16}%`;

  return (
    <div
      className={`alpine-range ${closing ? "is-closing" : ""} ${zoomed ? "is-zoomed" : ""}`}
      style={
        {
          "--pan-x": panX,
          "--focus-i": focused ?? 0,
        } as CSSProperties
      }
    >
      <header className="alpine-range__intro">
        <p>{tagline}</p>
        <h2 id="planet-panel-title">{title}</h2>
      </header>

      {zoomed && (
        <button
          type="button"
          className="alpine-range__descend"
          onClick={() => setFocused(null)}
        >
          <FaArrowLeft aria-hidden /> {t.descend}
        </button>
      )}

      <div className="alpine-range__world">
        <div className="alpine-range__sky" aria-hidden>
          <AlpineScene active={focused} />
        </div>
        <div className="alpine-range__peaks" role="group" aria-label={t.range}>
          {projects.map((item, index) => {
            const selected = focused === index;
            return (
              <button
                key={item.name}
                type="button"
                className={`alpine-peak ${selected ? "is-active" : ""}`}
                style={{ "--peak-i": index } as CSSProperties}
                aria-pressed={selected}
                aria-label={`${t.zoom} ${item.name}`}
                tabIndex={zoomed && !selected ? -1 : 0}
                onClick={() => setFocused(index)}
              >
                <span className="alpine-peak__name">{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="alpine-range__grain" aria-hidden />

      {project && (
        <article className="alpine-range__summit" key={project.name}>
          <p className="alpine-range__summit-kicker">{t.summit}</p>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <p className="alpine-range__tech">{project.tech.join(" · ")}</p>
          <div className="alpine-range__links">
            <a href={project.repo} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden /> Repo
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                <FaExternalLinkAlt aria-hidden /> Live
              </a>
            )}
          </div>
        </article>
      )}
    </div>
  );
};

const PlanetPanel = ({ body, closing, onClose }: PlanetPanelProps) => {
  const t = copy[useLang().lang];
  const closeButton = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isAlpineProjects = body.climate === "alpine" && (body.projects?.length ?? 0) > 0;
  const isCv = body.id === "cv";

  useEffect(() => {
    closeButton.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const delta =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? event.deltaY * 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? event.deltaY * el.clientHeight
            : event.deltaY;
      if (delta === 0) return;

      const max = el.scrollHeight - el.clientHeight;
      if (max <= 0) return;
      const next = Math.min(max, Math.max(0, el.scrollTop + delta));
      if (next === el.scrollTop) return;

      el.scrollTop = next;
      event.preventDefault();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [isCv]);

  const Icon = body.icon;
  const style = {
    "--c1": body.colors[0],
    "--c2": body.colors[1],
    "--c3": body.colors[2],
    "--glow": body.glow,
  } as CSSProperties;

  return (
    <div
      className={`planet-panel planet-panel--${body.climate} ${
        isAlpineProjects ? "planet-panel--range" : ""
      } ${isCv ? "planet-panel--document" : ""} ${closing ? "is-closing" : ""}`}
      style={style}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="planet-panel-title"
    >
      {!isAlpineProjects && (
        <div className="planet-panel__climate" aria-hidden>
          <span className="planet-panel__climate-glow" />
          <PlanetAmbience climate={body.climate} />
        </div>
      )}

      <button ref={closeButton} className="planet-panel__back" onClick={onClose}>
        <FaArrowLeft aria-hidden /> {t.back}
      </button>

      {isAlpineProjects && body.projects ? (
        <AlpineProjects
          projects={body.projects}
          title={body.name}
          tagline={body.tagline}
          closing={closing}
        />
      ) : isCv ? (
        <div ref={scrollRef} className="planet-panel__document" data-lenis-prevent>
          <div className="planet-panel__sheet">
          <Resume titleId="planet-panel-title" />
          </div>
        </div>
      ) : (
        <div className="planet-panel__content">
          <div className="planet-panel__orb">
            <Icon aria-hidden />
          </div>
          <p className="planet-panel__tagline">{body.tagline}</p>
          <h2 id="planet-panel-title" className="planet-panel__title">
            {body.name}
          </h2>
          <p className="planet-panel__description">{body.description}</p>

          {body.facts.length > 0 && (
            <ul className="planet-panel__facts">
              {body.facts.map((fact) => (
                <li key={fact.label}>
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </li>
              ))}
            </ul>
          )}

          {body.links.length > 0 && (
            <div className="planet-panel__ctas">
              {body.links.map((link) => {
                const LinkIcon = link.icon;
                const label = (
                  <>
                    {LinkIcon && <LinkIcon aria-hidden />}
                    {link.label}
                    <FaArrowRight aria-hidden />
                  </>
                );

                return link.internal ? (
                  <Link key={link.href} className="planet-panel__cta" to={link.href}>
                    {label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    className="planet-panel__cta"
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PlanetPanel;
