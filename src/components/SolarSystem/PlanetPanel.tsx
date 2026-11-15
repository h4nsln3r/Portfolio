import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import type { CelestialBody } from "./bodies";

type PlanetPanelProps = {
  body: CelestialBody;
  closing: boolean;
  onClose: () => void;
};

const PlanetPanel = ({ body, closing, onClose }: PlanetPanelProps) => {
  const closeButton = useRef<HTMLButtonElement>(null);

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

  const cta = body.link.internal ? (
    <Link className="planet-panel__cta" to={body.link.href}>
      {body.link.label} <FaArrowRight aria-hidden />
    </Link>
  ) : (
    <a
      className="planet-panel__cta"
      href={body.link.href}
      target={body.link.href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
    >
      {body.link.label} <FaArrowRight aria-hidden />
    </a>
  );

  return (
    <div
      className={`planet-panel ${closing ? "is-closing" : ""}`}
      style={style}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="planet-panel-title"
    >
      <div className="planet-panel__surface" aria-hidden>
        <span className="planet-panel__aurora" />
        <span className="planet-panel__aurora planet-panel__aurora--two" />
        <span className="planet-panel__dust" />
      </div>

      <button ref={closeButton} className="planet-panel__back" onClick={onClose}>
        <FaArrowLeft aria-hidden /> Tillbaka till rymden
      </button>

      <div className="planet-panel__content">
        <div className="planet-panel__orb">
          <Icon aria-hidden />
        </div>
        <p className="planet-panel__tagline">{body.tagline}</p>
        <h2 id="planet-panel-title" className="planet-panel__title">
          {body.name}
        </h2>
        <p className="planet-panel__description">{body.description}</p>

        <ul className="planet-panel__facts">
          {body.facts.map((fact) => (
            <li key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </li>
          ))}
        </ul>

        {cta}
      </div>
    </div>
  );
};

export default PlanetPanel;
