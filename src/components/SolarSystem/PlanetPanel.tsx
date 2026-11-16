import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import type { CelestialBody, Project } from "./bodies";

type PlanetPanelProps = {
  body: CelestialBody;
  closing: boolean;
  onClose: () => void;
};

type PeakShape = {
  body: string;
  shade: string;
  snow: string;
  ridge: string;
};

const PEAK_SHAPES: PeakShape[] = [
  {
    body: "M 6 100 L 24 58 L 34 68 L 48 22 L 62 54 L 74 44 L 94 100 Z",
    shade: "M 48 22 L 62 54 L 74 44 L 94 100 L 48 100 Z",
    snow: "M 38 40 L 48 22 L 58 42 L 48 38 Z",
    ridge: "M 34 68 L 48 22 L 62 54",
  },
  {
    body: "M 4 100 L 18 62 L 30 74 L 44 28 L 56 48 L 68 18 L 84 58 L 96 100 Z",
    shade: "M 68 18 L 84 58 L 96 100 L 68 100 Z",
    snow: "M 58 34 L 68 18 L 78 42 L 68 36 Z M 38 42 L 44 28 L 50 44 L 44 40 Z",
    ridge: "M 30 74 L 44 28 L 56 48 L 68 18 L 84 58",
  },
  {
    body: "M 8 100 L 26 52 L 40 66 L 52 14 L 66 48 L 78 34 L 92 100 Z",
    shade: "M 52 14 L 66 48 L 78 34 L 92 100 L 52 100 Z",
    snow: "M 42 32 L 52 14 L 64 40 L 52 34 Z",
    ridge: "M 40 66 L 52 14 L 66 48 L 78 34",
  },
  {
    body: "M 10 100 L 32 46 L 44 60 L 58 20 L 80 56 L 90 100 Z",
    shade: "M 58 20 L 80 56 L 90 100 L 58 100 Z",
    snow: "M 48 36 L 58 20 L 70 44 L 58 38 Z",
    ridge: "M 44 60 L 58 20 L 80 56",
  },
  {
    body: "M 2 100 L 16 70 L 28 82 L 40 40 L 54 58 L 66 24 L 82 62 L 98 100 Z",
    shade: "M 66 24 L 82 62 L 98 100 L 66 100 Z",
    snow: "M 56 40 L 66 24 L 76 48 L 66 42 Z",
    ridge: "M 40 40 L 54 58 L 66 24 L 82 62",
  },
];

const pineBand = (count: number, ground: number, minH: number, span: number, jitter = 47) =>
  Array.from({ length: count }, (_, index) => {
    const x = ((index + 0.2) / count) * 1200 + ((index * 13) % 11) - 5;
    const height = minH + ((index * jitter) % span);
    const width = 14 + (index % 5) * 5;
    const top = ground - height;
    const mid = ground - height * 0.45;
    return [
      `M ${x - width * 0.55} ${ground} L ${x} ${mid} L ${x + width * 0.55} ${ground} Z`,
      `M ${x - width * 0.4} ${mid + 8} L ${x} ${top} L ${x + width * 0.4} ${mid + 8} Z`,
    ].join(" ");
  }).join(" ");

type AlpineProjectsProps = {
  projects: Project[];
  title: string;
  tagline: string;
  description: string;
  closing: boolean;
};

const AlpineProjects = ({
  projects,
  title,
  tagline,
  description,
  closing,
}: AlpineProjectsProps) => {
  const [focused, setFocused] = useState<number | null>(null);
  const project = focused === null ? null : projects[focused];
  const zoomed = focused !== null;

  const panX =
    focused === null ? "0%" : `${((projects.length - 1) / 2 - focused) * 18}%`;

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
      <div className="alpine-range__sky" aria-hidden>
        <span className="alpine-range__sun" />
      </div>

      <header className="alpine-range__intro">
        <p>{tagline}</p>
        <h2 id="planet-panel-title">{title}</h2>
        <p className="alpine-range__lead">{description}</p>
        <p className="alpine-range__hint">Klicka på ett berg för att zooma till toppen</p>
      </header>

      {zoomed && (
        <button
          type="button"
          className="alpine-range__descend"
          onClick={() => setFocused(null)}
        >
          <FaArrowLeft aria-hidden /> Ner från toppen
        </button>
      )}

      <div className="alpine-range__world">
        <div className="alpine-range__terrain">
          <svg
            className="alpine-range__backdrop"
            viewBox="0 0 1440 260"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              fill="#7d97a2"
              d="M0 260 V168 L120 136 240 158 360 108 500 148 640 96 780 142 920 88 1060 140 1200 104 1340 146 1440 120 V260 Z"
            />
            <path
              fill="#e8efe8"
              opacity="0.85"
              d="M360 108 408 140 392 128 500 148 440 122 Z M640 96 692 138 668 122 780 142 720 118 Z M920 88 972 132 948 116 1060 140 1000 116 Z"
            />
          </svg>

          <svg
            className="alpine-range__hills"
            viewBox="0 0 1440 180"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              fill="#6a8a8f"
              d="M0 180 V110 C180 70 320 128 480 86 640 48 820 112 980 74 1140 40 1300 96 1440 70 V180 Z"
            />
            <path
              fill="#547478"
              d="M0 180 V128 C220 96 380 146 560 112 760 74 960 138 1160 108 1300 90 1380 120 1440 112 V180 Z"
            />
          </svg>

          <div className="alpine-range__peaks" role="group" aria-label="Projektberg">
            {projects.map((item, index) => {
              const shape = PEAK_SHAPES[index % PEAK_SHAPES.length];
              const selected = focused === index;
              return (
                <button
                  key={item.name}
                  type="button"
                  className={`alpine-peak ${selected ? "is-active" : ""}`}
                  style={{ "--peak-i": index } as CSSProperties}
                  aria-pressed={selected}
                  aria-label={`Zooma till ${item.name}`}
                  tabIndex={zoomed && !selected ? -1 : 0}
                  onClick={() => setFocused(index)}
                >
                  <span className="alpine-peak__stack">
                    <svg className="alpine-peak__shape" viewBox="0 0 100 100" aria-hidden>
                      <defs>
                        <linearGradient id={`peak-body-${index}`} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="var(--rock-light)" />
                          <stop offset="42%" stopColor="var(--rock)" />
                          <stop offset="100%" stopColor="var(--rock-deep)" />
                        </linearGradient>
                      </defs>
                      <path className="alpine-peak__body" d={shape.body} fill={`url(#peak-body-${index})`} />
                      <path className="alpine-peak__shade" d={shape.shade} />
                      <path className="alpine-peak__snowcap" d={shape.snow} />
                      <path className="alpine-peak__ridge" d={shape.ridge} />
                    </svg>
                    <span className="alpine-peak__name">{item.name}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="alpine-range__mist" aria-hidden />

          <svg
            className="alpine-range__woods alpine-range__woods--far"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path fill="#2a4638" d={pineBand(38, 180, 78, 42, 37)} />
          </svg>
          <svg
            className="alpine-range__woods alpine-range__woods--mid"
            viewBox="0 0 1200 190"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path fill="#1a3226" d={pineBand(44, 190, 96, 46, 41)} />
          </svg>
          <svg
            className="alpine-range__woods"
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path fill="#0b1812" d={pineBand(52, 220, 128, 58, 53)} />
          </svg>
        </div>
      </div>

      <div className="alpine-range__grain" aria-hidden />

      {project && (
        <article className="alpine-range__summit" key={project.name}>
          <p className="alpine-range__summit-kicker">på toppen</p>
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
  const closeButton = useRef<HTMLButtonElement>(null);
  const isAlpineProjects = body.climate === "alpine" && (body.projects?.length ?? 0) > 0;

  useEffect(() => {
    closeButton.current?.focus({ preventScroll: true });
  }, []);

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
      } ${closing ? "is-closing" : ""}`}
      style={style}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="planet-panel-title"
    >
      {!isAlpineProjects && (
        <div className="planet-panel__climate" aria-hidden>
          <span className="planet-panel__climate-glow" />
          <span className="planet-panel__climate-layer" />
          <span className="planet-panel__climate-layer planet-panel__climate-layer--two" />
          <span className="planet-panel__climate-dust" />
        </div>
      )}

      <button ref={closeButton} className="planet-panel__back" onClick={onClose}>
        <FaArrowLeft aria-hidden /> Tillbaka till rymden
      </button>

      {isAlpineProjects && body.projects ? (
        <AlpineProjects
          projects={body.projects}
          title={body.name}
          tagline={body.tagline}
          description={body.description}
          closing={closing}
        />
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
