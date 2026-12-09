import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import type { CelestialBody, Project } from "./bodies";
import Resume from "../../pages/Resume";
import { useLang, type Lang } from "../../i18n/language";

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

const pineTree = (x: number, ground: number, height: number, width: number) => {
  const top = ground - height;
  const mid = ground - height * 0.42;
  const low = ground - height * 0.18;
  return [
    `M ${x - width * 0.22} ${ground} L ${x - width * 0.12} ${ground - height * 0.12} L ${x + width * 0.12} ${ground - height * 0.12} L ${x + width * 0.22} ${ground} Z`,
    `M ${x - width * 0.72} ${low} L ${x} ${mid} L ${x + width * 0.72} ${low} Z`,
    `M ${x - width * 0.55} ${mid + height * 0.08} L ${x} ${top + height * 0.22} L ${x + width * 0.55} ${mid + height * 0.08} Z`,
    `M ${x - width * 0.34} ${top + height * 0.28} L ${x} ${top} L ${x + width * 0.34} ${top + height * 0.28} Z`,
  ].join(" ");
};

const pineBand = (
  count: number,
  ground: number,
  minH: number,
  span: number,
  jitter = 47,
  skip?: (x: number) => boolean,
) =>
  Array.from({ length: count }, (_, index) => {
    const x = ((index + 0.18) / count) * 1200 + ((index * 17) % 13) - 6;
    if (skip?.(x)) return "";
    const height = minH + ((index * jitter) % span);
    const width = 16 + (index % 6) * 4;
    return pineTree(x, ground, height, width);
  }).join(" ");

// Clearing so the å can pass between the trees
const streamClearing = (x: number) => x > 545 && x < 710;

const FOREST_NEAR = pineBand(58, 200, 118, 62, 53, streamClearing);
const FOREST_MID = pineBand(48, 180, 88, 48, 41, streamClearing);
const FOREST_FAR = pineBand(40, 160, 70, 38, 37);
// Flanking trees in front of the stream — kept on land, clear of the water
const FOREST_STREAM_COVER = [
  pineTree(470, 200, 136, 28),
  pineTree(515, 200, 118, 24),
  pineTree(780, 200, 140, 28),
  pineTree(825, 200, 122, 24),
].join(" ");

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
      <div className="alpine-range__sky" aria-hidden>
        <span className="alpine-range__veil" />
        <span className="alpine-range__sun" />
        <span className="alpine-range__cloud alpine-range__cloud--one" />
        <span className="alpine-range__cloud alpine-range__cloud--two" />
      </div>

      <header className="alpine-range__intro">
        <p>{tagline}</p>
        <h2 id="planet-panel-title">{title}</h2>
        <p className="alpine-range__lead">{description}</p>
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
        <div className="alpine-range__scene">
          <svg
            className="alpine-range__far-range"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              fill="#b7c4c8"
              d="M0 320 V210 L90 178 180 206 290 140 410 188 520 118 640 172 760 96 880 160 1000 112 1120 168 1240 128 1340 170 1440 148 V320 Z"
            />
            <path
              fill="#eef3f4"
              opacity="0.7"
              d="M290 140 340 188 318 168 410 188 360 160 Z M520 118 575 170 548 148 640 172 585 142 Z M760 96 820 158 790 132 880 160 820 128 Z M1000 112 1055 162 1030 140 1120 168 1065 138 Z"
            />
          </svg>

          <div className="alpine-range__peaks" role="group" aria-label={t.range}>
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
                  aria-label={`${t.zoom} ${item.name}`}
                  tabIndex={zoomed && !selected ? -1 : 0}
                  onClick={() => setFocused(index)}
                >
                  <span className="alpine-peak__stack">
                    <svg className="alpine-peak__shape" viewBox="0 0 100 100" aria-hidden>
                      <defs>
                        <linearGradient id={`peak-body-${index}`} x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="var(--rock-light)" />
                          <stop offset="48%" stopColor="var(--rock)" />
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

          <div className="alpine-range__haze" aria-hidden />

          <svg
            className="alpine-range__woods alpine-range__woods--far"
            viewBox="0 0 1200 160"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path fill="#3d5a48" d={FOREST_FAR} />
          </svg>
          <svg
            className="alpine-range__woods alpine-range__woods--mid"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path fill="#243f32" d={FOREST_MID} />
          </svg>

          {/* Å between the tree layers */}
          <svg
            className="alpine-range__stream-run"
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="stream-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b7d4da" />
                <stop offset="55%" stopColor="#6a949e" />
                <stop offset="100%" stopColor="#3a5c64" />
              </linearGradient>
            </defs>
            <path
              className="alpine-range__water alpine-range__water--run"
              fill="none"
              stroke="url(#stream-fill)"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M700 40
                C740 70 660 95 710 125
                C760 155 690 180 725 210
                C755 235 705 255 720 280"
            />
            <path
              className="alpine-range__glint alpine-range__glint--run"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="4"
              strokeLinecap="round"
              d="M700 42
                C738 72 662 97 710 127
                C758 157 692 182 725 212
                C752 236 708 256 720 278"
            />
          </svg>

          <svg
            className="alpine-range__woods"
            viewBox="0 0 1200 200"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path fill="#101f17" d={FOREST_NEAR} />
          </svg>
          <svg
            className="alpine-range__woods alpine-range__woods--cover"
            viewBox="0 0 1200 200"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path fill="#0c1812" d={FOREST_STREAM_COVER} />
          </svg>

          <svg
            className="alpine-range__shore"
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              fill="#6f7468"
              d="M0 56 V18 C80 8 160 28 260 14 360 2 460 24 580 10 700 0 820 22 960 8 1100 -2 1240 18 1440 10 V56 Z"
            />
            <path
              fill="#9a9f92"
              opacity="0.5"
              d="M0 56 V28 C100 20 220 34 360 24 520 12 680 30 860 18 1060 8 1260 24 1440 16 V56 Z"
            />
          </svg>
        </div>

        <div className="alpine-range__lake" aria-hidden>
          {/* Mask strip: hides any tree feet that would sit in the water */}
          <div className="alpine-range__bank-mask" />
          <svg
            className="alpine-range__stream"
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pond-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9ebec4" />
                <stop offset="35%" stopColor="#5f8f98" />
                <stop offset="100%" stopColor="#2a474e" />
              </linearGradient>
              <radialGradient id="pond-sheen" cx="42%" cy="28%" r="55%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
                <stop offset="55%" stopColor="#fff" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              className="alpine-range__water alpine-range__water--pond"
              fill="url(#pond-fill)"
              d="M-40 42
                C140 18 300 48 470 28
                S780 8 980 34
                S1240 68 1480 30
                L1480 210 L-40 210 Z"
            />
            <path
              fill="url(#pond-sheen)"
              d="M40 48
                C210 28 390 54 560 36
                S880 16 1060 42
                S1300 72 1440 48
                C1300 82 1120 96 920 80
                S500 62 260 88
                S40 68 40 48 Z"
            />
          </svg>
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
  const relatedLinks = isCv ? body.links.filter((link) => link.href !== "/cv") : [];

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
          <span className="planet-panel__climate-layer" />
          <span className="planet-panel__climate-layer planet-panel__climate-layer--two" />
          <span className="planet-panel__climate-dust" />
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
          description={body.description}
          closing={closing}
        />
      ) : isCv ? (
        <div ref={scrollRef} className="planet-panel__document" data-lenis-prevent>
          <div className="planet-panel__sheet">
          <Resume
            titleId="planet-panel-title"
            toolbarExtra={relatedLinks.map((link) =>
              link.internal ? (
                <Link key={link.href} to={link.href}>
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              )
            )}
          />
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
