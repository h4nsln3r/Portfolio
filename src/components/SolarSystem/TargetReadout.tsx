import type { CSSProperties } from "react";

export type ReadoutTarget = {
  id: string;
  title: string;
  text: string;
  hint?: string;
  colors: [string, string, string];
  glow: string;
};

type TargetReadoutProps = {
  target: ReadoutTarget | null;
};

const TargetReadout = ({ target }: TargetReadoutProps) => {
  const style = target
    ? ({
        "--c1": target.colors[0],
        "--c2": target.colors[1],
        "--glow": target.glow,
      } as CSSProperties)
    : undefined;

  return (
    <div
      className={`target-readout ${target ? "is-locked" : ""}`}
      style={style}
      aria-live="polite"
      aria-hidden={!target}
    >
      <div className="target-readout__frame">
        <span className="target-readout__corner target-readout__corner--tl" aria-hidden />
        <span className="target-readout__corner target-readout__corner--tr" aria-hidden />
        <span className="target-readout__corner target-readout__corner--bl" aria-hidden />
        <span className="target-readout__corner target-readout__corner--br" aria-hidden />
        <span className="target-readout__scanline" aria-hidden />

        {target && (
          <div key={target.id} className="target-readout__content">
            <h3 className="target-readout__title">{target.title}</h3>
            <p className="target-readout__ingress">{target.text}</p>
            {target.hint && <p className="target-readout__hint">{target.hint}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default TargetReadout;
