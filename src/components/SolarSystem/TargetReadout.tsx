import { Link } from "react-router-dom";
import type { CelestialBody } from "./bodies";
import type { CSSProperties } from "react";

type TargetReadoutProps = {
  body: CelestialBody | null;
  onLand?: (id: string) => void;
  onKeep?: (id: string) => void;
  onRelease?: () => void;
};

const TargetReadout = ({ body, onLand, onKeep, onRelease }: TargetReadoutProps) => {
  const style = body
    ? ({
        "--c1": body.colors[0],
        "--c2": body.colors[1],
        "--glow": body.glow,
      } as CSSProperties)
    : undefined;

  return (
    <div
      className={`target-readout ${body ? "is-locked" : ""}`}
      style={style}
      aria-live="polite"
      aria-hidden={!body}
      onPointerEnter={() => {
        if (body) onKeep?.(body.id);
      }}
      onPointerLeave={() => onRelease?.()}
    >
      <div className="target-readout__frame">
        <span className="target-readout__corner target-readout__corner--tl" aria-hidden />
        <span className="target-readout__corner target-readout__corner--tr" aria-hidden />
        <span className="target-readout__corner target-readout__corner--bl" aria-hidden />
        <span className="target-readout__corner target-readout__corner--br" aria-hidden />
        <span className="target-readout__scanline" aria-hidden />

        {body && (
          <div key={body.id} className="target-readout__content">
            <div className="target-readout__meta">
              <span className="target-readout__status">Target locked</span>
              <span className="target-readout__kind">{body.kind}</span>
            </div>

            <h3 className="target-readout__title">{body.name}</h3>
            <p className="target-readout__ingress">{body.tagline}</p>

            <ul className="target-readout__scan">
              {body.scan.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {body.links.length > 0 && (
              <div className="target-readout__links">
                {body.links.map((link) => {
                  const Icon = link.icon;
                  const label = (
                    <>
                      {Icon && <Icon aria-hidden />}
                      <span>{link.label}</span>
                    </>
                  );

                  return link.internal ? (
                    <Link key={link.href} className="target-readout__link" to={link.href}>
                      {label}
                    </Link>
                  ) : (
                    <a
                      key={link.href}
                      className="target-readout__link"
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

            {onLand && (
              <button
                type="button"
                className="target-readout__land"
                onClick={() => onLand(body.id)}
              >
                {body.underwater ? "Dyk under ytan" : "Klicka för att landa"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TargetReadout;
