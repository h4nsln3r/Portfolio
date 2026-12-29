import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

const useSvgId = () => useId().replace(/:/g, "");

/** Brief "poked" state for creatures that react to a click or tap. */
const usePoke = (duration: number) => {
  const [poked, setPoked] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const poke = () => {
    if (poked) return;
    setPoked(true);
    timer.current = window.setTimeout(() => setPoked(false), duration);
  };
  return [poked, poke] as const;
};

type SwimmerProps = {
  /** Vertical position within the depth column, in vh. */
  top: number;
  /** Cruise speed in viewport widths per second. */
  speed: number;
  dir?: "right" | "left";
  width: string;
  children: ReactNode;
};

/** A creature that roams freely across the screen; movement is driven by `createSwimmers`. */
export const Swimmer = ({ top, speed, dir = "right", width, children }: SwimmerProps) => (
  <div className="ww-swimmer" data-swim data-speed={speed} data-dir={dir} style={{ top: `${top}vh`, width }}>
    <div className="ww-face">{children}</div>
  </div>
);

type SmallFishProps = { body: string; fin: string; belly: string; glow?: string; style?: CSSProperties };

export const SmallFish = ({ body, fin, belly, glow, style }: SmallFishProps) => (
  <svg viewBox="0 0 64 32" className="ww-small-fish" style={style}>
    <g className="ww-tail">
      <path d="M16 16 L2 5 Q7 16 2 27 Z" fill={fin} />
    </g>
    <path d="M26 7 Q34 -1 42 7 Z" fill={fin} />
    <ellipse cx="36" cy="16" rx="22" ry="11" fill={body} />
    <path d="M18 18 Q36 30 56 18 Q36 24 18 18 Z" fill={belly} opacity="0.8" />
    {glow && (
      <>
        <circle cx="30" cy="20" r="1.6" fill={glow} className="ww-glow-dot" />
        <circle cx="37" cy="21" r="1.6" fill={glow} className="ww-glow-dot" />
        <circle cx="44" cy="20" r="1.6" fill={glow} className="ww-glow-dot" />
      </>
    )}
    <circle cx="48" cy="13" r="3.6" fill="#fff" />
    <circle cx="49" cy="13" r="2" fill="#0b1a2a" />
    <circle cx="49.8" cy="12.2" r="0.7" fill="#fff" />
  </svg>
);

const SCHOOL_LAYOUT = [
  [0, 18],
  [14, 0],
  [16, 36],
  [30, 14],
  [34, 46],
  [46, 2],
  [50, 30],
  [64, 18],
];

export const School = (props: Omit<SmallFishProps, "style">) => (
  <div className="ww-school">
    {SCHOOL_LAYOUT.map(([x, y], i) => (
      <SmallFish
        key={i}
        {...props}
        style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 0.37}s` }}
      />
    ))}
  </div>
);

export const Clownfish = () => {
  const clip = useSvgId();
  return (
    <svg viewBox="0 0 110 60" className="ww-creature">
      <defs>
        <clipPath id={clip}>
          <ellipse cx="58" cy="30" rx="36" ry="21" />
        </clipPath>
      </defs>
      <g className="ww-tail">
        <path d="M26 30 L4 12 Q12 30 4 48 Z" fill="#ff7b29" stroke="#2a1a1a" strokeWidth="2" strokeLinejoin="round" />
      </g>
      <path d="M44 12 Q58 -2 74 11" fill="#ff8f3f" stroke="#2a1a1a" strokeWidth="2" />
      <path d="M50 48 Q58 60 66 49" fill="#ff8f3f" stroke="#2a1a1a" strokeWidth="2" />
      <ellipse cx="58" cy="30" rx="36" ry="21" fill="#ff7b29" />
      <g clipPath={`url(#${clip})`}>
        <path d="M38 0 Q30 30 38 60 L50 60 Q42 30 50 0 Z" fill="#fff" stroke="#2a1a1a" strokeWidth="2" />
        <path d="M68 0 Q62 30 68 60 L78 60 Q72 30 78 0 Z" fill="#fff" stroke="#2a1a1a" strokeWidth="2" />
      </g>
      <ellipse cx="58" cy="30" rx="36" ry="21" fill="none" stroke="#2a1a1a" strokeWidth="2" />
      <ellipse cx="76" cy="36" rx="4" ry="2.5" fill="#ff4f6d" opacity="0.45" />
      <circle cx="83" cy="25" r="6" fill="#fff" />
      <circle cx="84.5" cy="25" r="3.6" fill="#1a1020" />
      <circle cx="85.6" cy="23.6" r="1.3" fill="#fff" />
      <path d="M86 37 Q90 40 93 36" fill="none" stroke="#2a1a1a" strokeWidth="2" strokeLinecap="round" />
      <g className="ww-fin">
        <path d="M60 34 Q52 46 64 44 Q66 39 60 34 Z" fill="#ffa560" stroke="#2a1a1a" strokeWidth="1.5" />
      </g>
    </svg>
  );
};

export const BigFish = () => {
  const grad = useSvgId();
  return (
    <svg viewBox="0 0 140 70" className="ww-creature">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fe9ff" />
          <stop offset="1" stopColor="#1d7fb8" />
        </linearGradient>
      </defs>
      <g className="ww-tail">
        <path d="M36 35 Q20 20 6 10 Q14 35 6 60 Q20 50 36 35 Z" fill="#2aa8d8" />
      </g>
      <path d="M56 15 Q76 -4 98 15 Z" fill="#2aa8d8" />
      <ellipse cx="78" cy="36" rx="46" ry="24" fill={`url(#${grad})`} />
      <path d="M40 42 Q78 64 118 42 Q78 52 40 42 Z" fill="#c8fbff" opacity="0.55" />
      <path
        d="M58 26 q6 6 0 12 M68 23 q7 8 0 17 M78 23 q7 8 0 17 M88 24 q6 7 0 15"
        stroke="#d4faff"
        strokeOpacity="0.35"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="104" cy="30" r="7" fill="#fff" />
      <circle cx="106" cy="30" r="4.2" fill="#08243a" />
      <circle cx="107.4" cy="28.4" r="1.5" fill="#fff" />
      <path d="M112 43 Q117 46 121 42" stroke="#0e4a6e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <g className="ww-fin">
        <path d="M80 40 Q70 56 86 52 Z" fill="#8ff3ff" />
      </g>
    </svg>
  );
};

type JellyProps = { top: number; left: string; width: string; edge: string; core: string; delay?: number };

export const Jelly = ({ top, left, width, edge, core, delay = 0 }: JellyProps) => {
  const grad = useSvgId();
  return (
    <div
      className="ww-jelly"
      style={{ top: `${top}vh`, left, width, "--delay": `${delay}s`, "--glow": edge } as CSSProperties}
    >
      <svg viewBox="0 0 80 130" className="ww-creature">
        <defs>
          <radialGradient id={grad} cx="0.5" cy="0.3" r="0.75">
            <stop offset="0" stopColor={core} />
            <stop offset="1" stopColor={edge} />
          </radialGradient>
        </defs>
        {[18, 29, 40, 51, 62].map((x, i) => (
          <path
            key={x}
            className="ww-tentacle"
            style={{ animationDelay: `${-i * 0.45}s` }}
            d={`M${x} 46 q ${i % 2 ? 6 : -6} 18 0 36 q ${i % 2 ? -6 : 6} 18 0 36`}
            stroke={edge}
            strokeWidth={i === 2 ? 4 : 2.5}
            fill="none"
            strokeLinecap="round"
            opacity="0.75"
          />
        ))}
        <g className="ww-bell">
          <path
            d="M6 48 Q6 6 40 6 Q74 6 74 48 Q66 43 58 48 Q50 43 40 48 Q30 43 22 48 Q14 43 6 48 Z"
            fill={`url(#${grad})`}
            opacity="0.92"
          />
          <ellipse cx="27" cy="19" rx="9" ry="5" fill="#fff" opacity="0.35" transform="rotate(-25 27 19)" />
          <circle cx="31" cy="32" r="2.6" fill="#1d0a24" />
          <circle cx="49" cy="32" r="2.6" fill="#1d0a24" />
          <path d="M36 38 Q40 41 44 38" stroke="#1d0a24" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <ellipse cx="25" cy="37" rx="3.5" ry="2" fill="#ff4f9a" opacity="0.4" />
          <ellipse cx="55" cy="37" rx="3.5" ry="2" fill="#ff4f9a" opacity="0.4" />
        </g>
      </svg>
    </div>
  );
};

const SPIKES = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  const point = (r: number, offset: number) =>
    `${(60 + Math.cos(a + offset) * r).toFixed(1)} ${(55 + Math.sin(a + offset) * r).toFixed(1)}`;
  return `M${point(27, -0.13)} L${point(40, 0)} L${point(27, 0.13)} Z`;
});

export const Pufferfish = ({ top, left }: { top: number; left: string }) => {
  const grad = useSvgId();
  const [puffed, poke] = usePoke(1800);
  return (
    <div
      className={`ww-puffer ${puffed ? "is-puffed" : ""}`}
      style={{ top: `${top}vh`, left }}
      data-swim
      data-speed="0.018"
      data-roam="0.16"
      data-dir="left"
      onClick={poke}
      onPointerEnter={(event) => event.pointerType === "mouse" && poke()}
    >
      <div className="ww-face">
        <svg viewBox="0 0 120 110" className="ww-creature">
          <defs>
            <radialGradient id={grad} cx="0.4" cy="0.35" r="0.75">
              <stop offset="0" stopColor="#fff0a0" />
              <stop offset="1" stopColor="#f0a92e" />
            </radialGradient>
          </defs>
          <g className="ww-tail">
            <path d="M32 55 L12 42 Q16 55 12 68 Z" fill="#e09a26" />
          </g>
          <g className="ww-spikes" fill="#e0a033">
            {SPIKES.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <circle cx="60" cy="55" r="30" fill={`url(#${grad})`} />
          <path d="M34 64 Q60 92 86 64 Q60 77 34 64 Z" fill="#fff6d6" />
          <circle cx="48" cy="38" r="3" fill="#d48a22" opacity="0.7" />
          <circle cx="40" cy="50" r="2.4" fill="#d48a22" opacity="0.7" />
          <circle cx="56" cy="30" r="2" fill="#d48a22" opacity="0.7" />
          <circle cx="74" cy="46" r="8" fill="#fff" />
          <circle cx="76" cy="47" r="5" fill="#1b1208" />
          <circle cx="77.8" cy="44.8" r="1.8" fill="#fff" />
          <ellipse cx="70" cy="60" rx="4.5" ry="2.6" fill="#ff6b6b" opacity="0.4" />
          <ellipse cx="89" cy="58" rx="3" ry="3.6" fill="#7a3b1a" className="ww-puffer__mouth" />
          <g className="ww-fin">
            <path d="M62 60 Q52 72 66 70 Z" fill="#f7c65a" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export const Seahorse = ({ top, left }: { top: number; left: string }) => {
  const grad = useSvgId();
  return (
    <div className="ww-seahorse" style={{ top: `${top}vh`, left }}>
      <svg viewBox="0 0 80 150" className="ww-creature">
        <defs>
          <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe07a" />
            <stop offset="1" stopColor="#ff9f43" />
          </linearGradient>
        </defs>
        <g className="ww-fin">
          <path d="M22 66 Q4 60 8 80 Q14 76 22 78 Z" fill="#ffd36b" opacity="0.85" />
        </g>
        <path
          d="M40 22 C 58 18, 66 34, 56 46 C 64 62, 56 86, 46 100 C 40 112, 50 126, 60 124 C 70 122, 68 108, 58 110 C 54 120, 42 134, 32 122 C 22 110, 30 94, 32 84 C 20 72, 26 52, 36 46 C 30 38, 30 26, 40 22 Z"
          fill={`url(#${grad})`}
        />
        <path d="M54 26 L74 22 Q76 30 70 32 L56 34 Z" fill="#ffb84d" />
        <path d="M38 22 l-2 -10 l6 6 l2 -10 l4 10 l4 -6 l-2 12" fill="#ffb84d" />
        <path d="M40 52 q8 3 14 0 M38 62 q9 3 16 0 M38 72 q8 3 14 0 M38 82 q7 3 12 0" stroke="#e8862e" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="50" cy="31" r="4.6" fill="#fff" />
        <circle cx="51.2" cy="31.4" r="2.6" fill="#2a1608" />
        <circle cx="52" cy="30.2" r="0.9" fill="#fff" />
        <ellipse cx="46" cy="40" rx="3.5" ry="2" fill="#ff6b6b" opacity="0.4" />
      </svg>
    </div>
  );
};

export const Whale = () => {
  const body = useSvgId();
  return (
    <svg viewBox="0 0 420 160" className="ww-creature">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a6f9a" />
          <stop offset="0.55" stopColor="#1d4a70" />
          <stop offset="1" stopColor="#c5e4f4" />
        </linearGradient>
      </defs>
      <g className="ww-tail">
        <path d="M78 82 Q42 70 8 34 Q34 82 12 122 Q48 96 78 88 Z" fill="#1a4568" />
      </g>
      <path
        d="M70 84 C 104 34, 220 18, 330 42 C 392 56, 418 78, 414 96 C 408 122, 340 140, 250 138 C 160 136, 96 122, 70 84 Z"
        fill={`url(#${body})`}
      />
      <path d="M150 118 Q210 146 310 124 Q250 136 150 118 Z" fill="#e8f6ff" opacity="0.55" />
      <path d="M214 108 Q196 146 236 138 Z" fill="#163a58" />
      <path d="M330 70 Q360 58 392 78" stroke="#9ec8de" strokeWidth="2" fill="none" opacity="0.45" />
      <circle cx="368" cy="78" r="5.5" fill="#0a1c2c" />
      <circle cx="369.6" cy="76.2" r="1.8" fill="#e8f6ff" />
      <path d="M378 96 Q392 102 404 94" stroke="#0e2a40" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  );
};

export const Turtle = () => (
  <svg viewBox="0 0 160 100" className="ww-creature">
    <g className="ww-flipper ww-flipper--far">
      <ellipse cx="112" cy="30" rx="24" ry="7" fill="#3f8a50" transform="rotate(-30 112 30)" />
    </g>
    <ellipse cx="46" cy="72" rx="16" ry="6" fill="#4d9a5d" transform="rotate(25 46 72)" />
    <ellipse cx="118" cy="54" rx="13" ry="9" fill="#7cc98a" />
    <circle cx="134" cy="50" r="14" fill="#7cc98a" />
    <circle cx="140" cy="46" r="3.4" fill="#10221a" />
    <circle cx="141.2" cy="44.8" r="1.2" fill="#fff" />
    <path d="M139 56 Q143 59 147 55" stroke="#2c5a38" strokeWidth="2" fill="none" strokeLinecap="round" />
    <ellipse cx="80" cy="54" rx="45" ry="24" fill="#c9b67a" />
    <path d="M35 56 Q38 16 80 16 Q122 16 125 56 Z" fill="#4f8f52" />
    <path
      d="M80 16 L80 56 M58 22 L66 38 L58 56 M102 22 L94 38 L102 56 M66 38 L94 38 M44 34 L58 38 M116 34 L102 38"
      stroke="#2f5f37"
      strokeWidth="2.5"
      fill="none"
      strokeLinejoin="round"
    />
    <path d="M35 56 Q80 66 125 56" stroke="#c9b67a" strokeWidth="5" fill="none" />
    <g className="ww-flipper ww-flipper--near">
      <ellipse cx="104" cy="70" rx="28" ry="8" fill="#6dbb7c" transform="rotate(28 104 70)" />
    </g>
  </svg>
);

const ARM_SPREAD = [-58, -40, -22, -7, 7, 22, 40, 58];

export const Octopus = ({ top, left }: { top: number; left: string }) => {
  const grad = useSvgId();
  const [inked, poke] = usePoke(2200);
  return (
    <div className={`ww-octopus ${inked ? "is-inked" : ""}`} style={{ top: `${top}vh`, left }} onClick={poke}>
      <span className="ww-octopus__ink" aria-hidden />
      <div className="ww-octopus__body">
        <svg viewBox="0 0 220 240" className="ww-creature">
          <defs>
            <radialGradient id={grad} cx="0.4" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#ffbddb" />
              <stop offset="0.55" stopColor="#ff6fa8" />
              <stop offset="1" stopColor="#c73a74" />
            </radialGradient>
          </defs>
          {ARM_SPREAD.map((dx, i) => {
            const x = 110 + dx * 0.62;
            const curl = Math.sign(dx) * 10;
            const d = `M${x} 112 C ${x + dx * 0.25} 150, ${x + dx * 0.95} 168, ${x + dx} 202 q ${curl} 16 ${curl * 2.2} 2`;
            const back = i % 2 === 1;
            return (
              <g key={dx} className="ww-arm" style={{ animationDelay: `${-i * 0.35}s` }}>
                <path d={d} stroke={back ? "#b8306a" : "#e2508f"} strokeWidth="17" strokeLinecap="round" fill="none" />
                <path d={d} stroke={back ? "#d9578c" : "#ffa3c9"} strokeWidth="5" strokeLinecap="round" fill="none" strokeDasharray="0.1 11" />
              </g>
            );
          })}
          <path d="M50 116 C 38 40, 80 6, 110 6 C 140 6, 182 40, 170 116 C 150 136, 70 136, 50 116 Z" fill={`url(#${grad})`} />
          <circle cx="86" cy="32" r="6" fill="#ffd0e4" opacity="0.6" />
          <circle cx="128" cy="26" r="4" fill="#ffd0e4" opacity="0.6" />
          <circle cx="148" cy="52" r="5" fill="#ffd0e4" opacity="0.5" />
          <circle cx="70" cy="58" r="4" fill="#ffd0e4" opacity="0.5" />
          <g className="ww-blink">
            <ellipse cx="88" cy="86" rx="14" ry="16" fill="#fff" />
            <ellipse cx="132" cy="86" rx="14" ry="16" fill="#fff" />
            <circle cx="91" cy="90" r="8" fill="#2a0f2a" />
            <circle cx="135" cy="90" r="8" fill="#2a0f2a" />
            <circle cx="94" cy="85" r="3" fill="#fff" />
            <circle cx="138" cy="85" r="3" fill="#fff" />
          </g>
          <ellipse cx="70" cy="106" rx="8" ry="4.5" fill="#ff2f73" opacity="0.4" />
          <ellipse cx="150" cy="106" rx="8" ry="4.5" fill="#ff2f73" opacity="0.4" />
          <path className="ww-octopus__mouth" d="M102 108 Q110 116 118 108" stroke="#8a1f4f" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

export const Anglerfish = () => {
  const body = useSvgId();
  const glow = useSvgId();
  return (
    <svg viewBox="0 0 180 120" className="ww-creature ww-angler">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2e4260" />
          <stop offset="1" stopColor="#111a2a" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#f6ffb0" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#c8ff6a" stopOpacity="0.4" />
          <stop offset="1" stopColor="#7dff9a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="ww-tail">
        <path d="M36 64 L8 40 Q16 64 8 90 Z" fill="#1b2638" />
      </g>
      <path d="M58 30 Q72 16 90 25 Z" fill="#1b2638" />
      <path d="M30 64 C 30 30, 70 20, 104 26 C 132 30, 150 46, 152 62 C 150 84, 124 100, 96 100 C 60 100, 30 92, 30 64 Z" fill={`url(#${body})`} />
      <path d="M151 58 Q166 66 152 86 Q138 93 124 86 Q140 77 151 58 Z" fill="#05080f" />
      <path d="M141 65 l3 7 l3 -7 l3 7 l3 -7 M133 84 l3 -6 l3 6 l3 -6 l3 6" stroke="#e8f0ff" fill="none" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="122" cy="46" r="7" fill="#0a1020" stroke="#9fd8ff" strokeWidth="1.5" />
      <circle cx="124" cy="45" r="2.4" fill="#d8f4ff" />
      <g className="ww-fin">
        <path d="M92 70 Q80 88 100 84 Z" fill="#26364f" />
      </g>
      <path d="M104 26 Q112 -2 146 8" stroke="#3a4d6a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <g className="ww-lure">
        <circle cx="148" cy="11" r="24" fill={`url(#${glow})`} className="ww-lure__halo" />
        <circle cx="148" cy="11" r="5" fill="#f6ffc0" />
      </g>
    </svg>
  );
};

export const Crab = () => (
  <div className="ww-crab">
    <svg viewBox="0 0 100 70" className="ww-creature">
      <g className="ww-crab__legs" stroke="#c9472a" strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d="M32 46 l-14 4 l-6 10" />
        <path d="M34 52 l-12 8 l-3 8" />
        <path d="M68 46 l14 4 l6 10" />
        <path d="M66 52 l12 8 l3 8" />
      </g>
      <g className="ww-crab__claw ww-crab__claw--left">
        <path d="M32 38 Q16 28 17 14" stroke="#c9472a" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M10 6 Q24 0 24 14 Q16 11 14 18 Q4 13 10 6 Z" fill="#ff6a3d" />
      </g>
      <g className="ww-crab__claw ww-crab__claw--right">
        <path d="M68 38 Q84 28 83 14" stroke="#c9472a" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M90 6 Q76 0 76 14 Q84 11 86 18 Q96 13 90 6 Z" fill="#ff6a3d" />
      </g>
      <path d="M43 34 L41 22 M57 34 L59 22" stroke="#c9472a" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="50" cy="45" rx="24" ry="15" fill="#ff6a3d" />
      <circle cx="41" cy="20" r="4.5" fill="#fff" />
      <circle cx="59" cy="20" r="4.5" fill="#fff" />
      <circle cx="42" cy="20.5" r="2.4" fill="#1a0c08" />
      <circle cx="60" cy="20.5" r="2.4" fill="#1a0c08" />
      <path d="M45 48 Q50 52 55 48" stroke="#8a2a14" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

const KELP = [
  { x: 90, h: 260, delay: 0 },
  { x: 130, h: 190, delay: -1.4 },
  { x: 330, h: 230, delay: -0.6 },
  { x: 1120, h: 280, delay: -2.1 },
  { x: 1170, h: 200, delay: -0.9 },
  { x: 1340, h: 240, delay: -1.7 },
];

const ANEMONES = [
  { x: 420, color: "#6ff7ff" },
  { x: 860, color: "#ff8bd8" },
  { x: 1260, color: "#9dff8a" },
];

export const Skeleton = () => {
  const bone = useSvgId();
  const shade = useSvgId();

  return (
    <svg viewBox="0 0 220 230" className="ww-creature" aria-hidden>
      <defs>
        <linearGradient id={bone} x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f4eee3" />
          <stop offset="0.55" stopColor="#e4d9c6" />
          <stop offset="1" stopColor="#cbbda6" />
        </linearGradient>
        <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8ccb8" />
          <stop offset="1" stopColor="#b7aa94" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="222" rx="58" ry="6.5" fill="#02060c" opacity="0.45" />

      <g fill={`url(#${bone})`} stroke="#2a241c" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        {/* Far leg: thigh forward, knee up, shin down */}
        <path d="M96 186 C82 180, 64 168, 58 156 C54 148, 62 144, 70 150 C80 160, 92 174, 102 184 Z" />
        <circle cx="60" cy="152" r="7.2" fill={`url(#${shade})`} />
        <path d="M56 156 C48 170, 46 188, 52 204 C56 212, 66 212, 68 202 C66 186, 64 170, 64 156 Z" />
        <path d="M46 204 C44 214, 54 220, 70 216 C78 214, 78 206, 70 204 C62 206, 52 206, 46 204 Z" />

        {/* Pelvis resting on the sand */}
        <path d="M80 176 C72 172, 68 184, 74 196 C82 208, 98 210, 110 200 C122 210, 140 208, 148 196 C154 184, 150 172, 140 176 C130 184, 118 186, 110 184 C102 186, 90 184, 80 176 Z" />
        <ellipse cx="92" cy="190" rx="7.5" ry="9" fill="#1a1410" stroke="none" />
        <ellipse cx="128" cy="190" rx="7.5" ry="9" fill="#1a1410" stroke="none" />
        <path d="M102 196 Q110 206 118 196" fill="none" stroke="#2a241c" strokeWidth="1.6" />

        {/* Near leg */}
        <path d="M124 184 C140 178, 158 166, 166 154 C170 146, 162 142, 154 148 C144 158, 132 172, 122 182 Z" />
        <circle cx="164" cy="150" r="7.4" fill={`url(#${shade})`} />
        <path d="M168 154 C176 168, 178 186, 172 202 C168 210, 158 210, 156 200 C158 184, 160 168, 162 154 Z" />
        <path d="M154 202 C152 212, 162 218, 180 214 C188 212, 188 204, 178 202 C170 204, 160 204, 154 202 Z" />

        {/* Upper body leans back against the rock */}
        <g transform="rotate(-18 110 178)">
          {/* Far arm resting over the raised knee */}
          <path d="M88 90 C74 100, 62 114, 58 130 C56 140, 64 144, 70 136 C74 124, 82 110, 92 98 Z" />
          <circle cx="60" cy="136" r="5.6" fill={`url(#${shade})`} />
          <path d="M56 140 C50 150, 50 160, 56 166 C62 170, 68 166, 68 158 C66 150, 62 144, 60 140 Z" />
          <path d="M52 164 l-6 6 m8 -4 l-2 8 m7 -6 l3 8 m5 -6 l6 4" fill="none" stroke="#d9d0c0" strokeWidth="2.3" />

          {/* Spine and ribcage */}
          <path d="M106 76 L104 176" fill="none" stroke={`url(#${shade})`} strokeWidth="7.5" />
          {[80, 88, 96, 104, 112, 120, 128, 136, 144, 152, 160].map((y) => (
            <rect key={y} x="101" y={y} width="10" height="6.2" rx="2" fill={`url(#${shade})`} />
          ))}
          <path d="M88 84 C78 82, 74 90, 82 94 C92 90, 102 88, 110 88 C120 88, 132 90, 140 94 C148 90, 144 82, 134 84" fill="none" stroke={`url(#${bone})`} strokeWidth="4" />
          <path d="M84 94 C72 100, 68 112, 76 118 C88 112, 98 106, 106 104" fill="none" stroke={`url(#${bone})`} strokeWidth="3.3" />
          <path d="M134 94 C146 100, 150 112, 142 118 C130 112, 120 106, 112 104" fill="none" stroke={`url(#${bone})`} strokeWidth="3.3" />
          <path d="M82 104 C70 110, 66 122, 76 128 C88 122, 98 116, 106 114" fill="none" stroke={`url(#${bone})`} strokeWidth="3.3" />
          <path d="M136 104 C148 110, 152 122, 142 128 C130 122, 120 116, 112 114" fill="none" stroke={`url(#${bone})`} strokeWidth="3.3" />
          <path d="M82 114 C70 120, 68 132, 78 136 C90 130, 98 124, 106 122" fill="none" stroke={`url(#${bone})`} strokeWidth="3.2" />
          <path d="M136 114 C148 120, 150 132, 140 136 C128 130, 120 124, 112 122" fill="none" stroke={`url(#${bone})`} strokeWidth="3.2" />
          <path d="M84 124 C74 130, 72 140, 82 144 C92 138, 100 132, 106 130" fill="none" stroke={`url(#${bone})`} strokeWidth="3" />
          <path d="M134 124 C144 130, 146 140, 136 144 C126 138, 118 132, 112 130" fill="none" stroke={`url(#${bone})`} strokeWidth="3" />
          <path d="M106 92 L106 138" fill="none" stroke="#efe6d6" strokeWidth="3" />
          <path d="M100 138 Q110 146 120 138" fill="none" stroke={`url(#${bone})`} strokeWidth="2.8" />

          {/* Skull */}
          <path d="M88 46 C86 24, 98 12, 113 11 C130 10, 142 24, 141 44 C140 56, 134 64, 126 68 L100 68 C92 64, 88 56, 88 46 Z" />
          <path d="M94 36 C100 30, 108 30, 112 36" fill="none" stroke="#b7aa94" strokeWidth="2.3" />
          <path d="M116 35 C122 29, 130 30, 134 36" fill="none" stroke="#b7aa94" strokeWidth="2.3" />
          <path d="M90 50 C84 52, 84 60, 92 62" fill={`url(#${shade})`} />
          <path d="M138 49 C146 51, 146 60, 136 62" fill={`url(#${shade})`} />
          <path d="M98 66 L98 76 Q110 82 124 76 L124 66 C116 70, 106 70, 98 66 Z" />
          <path d="M101 70 h3.4 v4.4 h-3.4 Z M105.6 70.4 h3.4 v4.6 h-3.4 Z M110.4 70.4 h3.4 v4.4 h-3.4 Z M115.2 70 h3.2 v4.2 h-3.2 Z" fill="#f3ecdf" stroke="#2a241c" strokeWidth="0.7" />

          {/* Near arm, hand toward the shovel */}
          <path d="M132 90 C146 94, 158 104, 166 118 C170 126, 164 132, 156 126 C150 116, 142 104, 132 98 Z" />
          <circle cx="164" cy="124" r="5.8" fill={`url(#${shade})`} />
          <path d="M166 128 C176 136, 182 144, 180 154 C176 160, 168 158, 166 150 C166 142, 164 134, 162 128 Z" />
          <path d="M178 152 l7 4 m-5 4 l7 6 m-9 2 l5 7 m-11 0 l2 8" fill="none" stroke="#d9d0c0" strokeWidth="2.3" />

          <ellipse cx="102" cy="40" rx="7.2" ry="9" fill="#140f0c" stroke="none" />
          <ellipse cx="123" cy="39" rx="7.2" ry="9" fill="#140f0c" stroke="none" />
          <path d="M110 48 L115 59 L106 59 Z" fill="#140f0c" stroke="none" />
          <path d="M100 66 h24" fill="none" stroke="#1a1410" strokeWidth="1.3" />
        </g>
      </g>
    </svg>
  );
};

export const SeafloorRock = () => {
  const rock = useSvgId();
  const moss = useSvgId();

  return (
    <svg viewBox="0 0 240 210" className="ww-creature" aria-hidden>
      <defs>
        <linearGradient id={rock} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#314e62" />
          <stop offset="0.4" stopColor="#1a3344" />
          <stop offset="1" stopColor="#0b1822" />
        </linearGradient>
        <linearGradient id={moss} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a4a46" />
          <stop offset="1" stopColor="#0c2428" />
        </linearGradient>
      </defs>
      <ellipse cx="118" cy="196" rx="96" ry="11" fill="#02060c" opacity="0.42" />
      <path
        d="M22 178 C14 148, 24 100, 50 68 C70 42, 104 24, 142 30 C176 36, 206 62, 218 98 C230 132, 220 168, 190 184 C154 202, 96 204, 58 192 C36 186, 26 184, 22 178 Z"
        fill={`url(#${rock})`}
        stroke="#071018"
        strokeWidth="2.2"
      />
      <path d="M56 74 C84 42, 132 34, 170 52" fill="none" stroke="#4a7188" strokeWidth="5" strokeLinecap="round" opacity="0.38" />
      <path d="M74 96 C96 80, 128 78, 154 92" fill="none" stroke="#2c5166" strokeWidth="3" opacity="0.45" />
      <path d="M90 64 l18 38 l-12 30" fill="none" stroke="#08141c" strokeWidth="2.2" opacity="0.7" />
      <path d="M152 70 l-14 30 l18 24" fill="none" stroke="#08141c" strokeWidth="1.8" opacity="0.6" />
      <path d="M54 148 C70 138, 92 140, 104 152 C90 160, 66 160, 54 148 Z" fill={`url(#${moss})`} opacity="0.7" />
      <ellipse cx="168" cy="156" rx="16" ry="7" fill="#123832" opacity="0.45" />
      <path d="M188 168 C196 150, 214 146, 226 158 C220 176, 200 182, 188 168 Z" fill="#122838" stroke="#071018" strokeWidth="1.6" />
    </svg>
  );
};

export const Shovel = () => (
  <svg viewBox="0 0 56 156" className="ww-creature" aria-hidden>
    <path d="M18 12 Q28 -2 38 12" fill="none" stroke="#8a5a32" strokeWidth="5" strokeLinecap="round" />
    <rect x="25" y="12" width="6" height="92" rx="3" fill="#8a5a32" />
    <rect x="26.5" y="16" width="2" height="84" rx="1" fill="#c48a52" opacity="0.55" />
    <path d="M12 100 L44 100 L39 140 Q28 152 17 140 Z" fill="#9aa3ad" stroke="#4d5560" strokeWidth="2" />
    <path d="M18 108 L38 108 L35 128 Q28 134 21 128 Z" fill="#c5ced6" opacity="0.45" />
    <path d="M0 114 Q14 102 28 108 Q42 101 56 114 Q51 140 28 155 Q5 140 0 114 Z" fill="#132838" />
    <path d="M5 118 Q28 108 51 118 Q45 142 28 153 Q11 142 5 118 Z" fill="#1d3d50" />
    <path d="M9 120 Q28 112 47 120" fill="none" stroke="#3a5d72" strokeWidth="2.2" opacity="0.85" />
    <ellipse cx="16" cy="116" rx="5.5" ry="2.4" fill="#2a5166" opacity="0.9" />
    <ellipse cx="40" cy="115" rx="5" ry="2.2" fill="#2a5166" opacity="0.85" />
  </svg>
);

type SeafloorProps = {
  shovelTaken: boolean;
  digHits: number;
  opened: boolean;
  takeLabel: string;
  digLabel: string;
  needShovelLabel: string;
  onTakeShovel: () => void;
  onDig: () => void;
};

export const Seafloor = ({
  shovelTaken,
  digHits,
  opened,
  takeLabel,
  digLabel,
  onTakeShovel,
  onDig,
}: SeafloorProps) => {
  const sand = useSvgId();
  return (
    <div
      className={`ww-floor ${shovelTaken ? "is-armed" : ""} ${opened ? "is-opened" : ""}`}
      style={{ "--dig": digHits } as CSSProperties}
    >
      <div className="ww-floor__chasm" aria-hidden>
        <span className="ww-floor__chasm-glow" />
      </div>
      <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className="ww-floor__svg" aria-hidden>
        <defs>
          <linearGradient id={sand} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0c1d30" />
            <stop offset="1" stopColor="#03070d" />
          </linearGradient>
        </defs>
        <g className="ww-floor__side ww-floor__side--left">
          <path
            d={
              opened
                ? "M0 260 Q140 170 260 230 Q380 150 520 240 Q580 278 628 318 L640 400 L0 400 Z"
                : "M0 260 Q140 170 260 230 Q380 150 520 240 Q600 290 660 330 L0 330 Z"
            }
            fill="#06101d"
          />
          {KELP.filter(({ x }) => x < 720).map(({ x, h, delay }) => (
            <path
              key={x}
              className="ww-kelp"
              style={{ animationDelay: `${delay}s` }}
              d={`M${x} 330 C ${x - 24} ${330 - h * 0.35}, ${x + 26} ${330 - h * 0.65}, ${x - 6} ${330 - h}`}
              stroke="#0f4a45"
              strokeWidth="11"
              strokeLinecap="round"
              fill="none"
            />
          ))}
          <path
            d={
              opened
                ? "M0 312 Q280 274 520 292 Q590 300 628 318 L642 346 L612 372 L638 400 L0 400 Z"
                : "M0 312 Q360 270 720 300 L720 400 L0 400 Z"
            }
            fill={`url(#${sand})`}
          />
          {opened && (
            <path d="M628 318 L642 346 L612 372 L638 400 L668 400 L640 370 L668 344 L650 318 Z" fill="#1a3144" />
          )}
          <path d="M560 318 l-10 -40 m10 40 l14 -52 l-6 -18 m6 18 l12 -10 m-12 52 l26 -30" stroke="#4a1d45" strokeWidth="7" strokeLinecap="round" fill="none" />
          {ANEMONES.filter(({ x }) => x < 720).map(({ x, color }, i) => (
            <g key={x} className="ww-anemone" style={{ animationDelay: `${-i * 0.8}s`, color }}>
              {[-24, -12, 0, 12, 24].map((spread) => (
                <g key={spread}>
                  <path d={`M${x} 316 Q${x + spread * 0.4} 296 ${x + spread} 284`} stroke={color} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.55" />
                  <circle cx={x + spread} cy={284} r="4" fill={color} />
                </g>
              ))}
            </g>
          ))}
        </g>
        <g className="ww-floor__side ww-floor__side--right">
          <path
            d={
              opened
                ? "M812 318 Q880 286 940 250 Q1060 150 1180 220 Q1300 160 1440 230 L1440 400 L800 400 Z"
                : "M800 330 Q880 290 940 250 Q1060 150 1180 220 Q1300 160 1440 230 L1440 330 Z"
            }
            fill="#06101d"
          />
          {KELP.filter(({ x }) => x >= 720).map(({ x, h, delay }) => (
            <path
              key={x}
              className="ww-kelp"
              style={{ animationDelay: `${delay}s` }}
              d={`M${x} 330 C ${x - 24} ${330 - h * 0.35}, ${x + 26} ${330 - h * 0.65}, ${x - 6} ${330 - h}`}
              stroke="#0f4a45"
              strokeWidth="11"
              strokeLinecap="round"
              fill="none"
            />
          ))}
          <path
            d={
              opened
                ? "M812 318 Q980 312 1180 304 Q1320 292 1440 290 L1440 400 L792 400 L818 368 L788 342 L812 318 Z"
                : "M720 300 Q1080 318 1440 290 L1440 400 L720 400 Z"
            }
            fill={`url(#${sand})`}
          />
          {opened && (
            <path d="M812 318 L788 342 L818 368 L792 400 L762 400 L790 366 L764 340 L784 318 Z" fill="#1a3144" />
          )}
          {ANEMONES.filter(({ x }) => x >= 720).map(({ x, color }, i) => (
            <g key={x} className="ww-anemone" style={{ animationDelay: `${-i * 0.8}s`, color }}>
              {[-24, -12, 0, 12, 24].map((spread) => (
                <g key={spread}>
                  <path d={`M${x} 316 Q${x + spread * 0.4} 296 ${x + spread} 284`} stroke={color} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.55" />
                  <circle cx={x + spread} cy={284} r="4" fill={color} />
                </g>
              ))}
            </g>
          ))}
        </g>
      </svg>
      <div className="ww-floor__near">
        <Crab />
        <div className="ww-rock">
          <SeafloorRock />
        </div>
        <div className="ww-skeleton">
          <Skeleton />
        </div>
        {!shovelTaken && (
          <button type="button" className="ww-shovel" onClick={onTakeShovel} aria-label={takeLabel} title={takeLabel}>
            <Shovel />
          </button>
        )}
        {shovelTaken && !opened && (
          <button
            type="button"
            className="ww-dig"
            onClick={onDig}
            aria-label={digLabel}
          >
            <span className="ww-dig__mound" />
            <span className="ww-dig__hole" />
            <span className="ww-dig__glow" />
          </button>
        )}
      </div>
    </div>
  );
};

const TUNNEL_LEDGES = [8, 18, 29, 41, 53, 64, 76, 84];

export const Tunnel = () => (
  <div className="ww-tunnel" aria-hidden>
    <div className="ww-tunnel__mouth" />
    <div className="ww-tunnel__wall ww-tunnel__wall--left" />
    <div className="ww-tunnel__wall ww-tunnel__wall--right" />
    <div className="ww-tunnel__shaft" />
    {TUNNEL_LEDGES.map((top, i) => (
      <span
        key={top}
        className={`ww-tunnel__ledge ${i % 2 ? "ww-tunnel__ledge--right" : "ww-tunnel__ledge--left"}`}
        style={{ top: `${top}%` }}
      />
    ))}
    <div className="ww-tunnel__glow" />
  </div>
);

export const AlienFish = () => {
  const body = useSvgId();
  return (
    <svg viewBox="0 0 150 70" className="ww-creature">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a1860" />
          <stop offset="1" stopColor="#12081f" />
        </linearGradient>
      </defs>
      <g className="ww-tail">
        <path d="M34 36 L6 16 Q16 36 6 56 Z" fill="#241038" />
      </g>
      <path d="M70 16 Q92 -2 108 18 Z" fill="#4a2080" />
      <ellipse cx="82" cy="36" rx="48" ry="22" fill={`url(#${body})`} />
      <circle cx="58" cy="30" r="4.2" fill="#d8ff6a" className="ww-glow-dot" />
      <circle cx="74" cy="26" r="5.4" fill="#7dffef" className="ww-glow-dot" />
      <circle cx="92" cy="30" r="4.6" fill="#ff7ad9" className="ww-glow-dot" />
      <circle cx="108" cy="34" r="3.4" fill="#d8ff6a" className="ww-glow-dot" />
      <circle cx="112" cy="40" r="7" fill="#0a0614" />
      <circle cx="114" cy="39" r="2.4" fill="#f4ffb0" />
      <path d="M118 48 Q128 54 136 46" stroke="#7dffef" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
};

export const Eel = () => (
  <svg viewBox="0 0 280 70" className="ww-creature ww-eel">
    <path
      className="ww-eel__body"
      d="M8 40 C 40 8, 70 62, 110 34 C 150 8, 180 60, 220 32 C 246 16, 262 28, 272 36 C 260 48, 244 52, 220 42 C 180 70, 150 18, 110 46 C 70 72, 40 18, 8 40 Z"
      fill="#1a0a28"
    />
    {[48, 86, 124, 162, 200, 236].map((x, i) => (
      <circle key={x} cx={x} cy={i % 2 ? 30 : 42} r="3.2" fill={i % 2 ? "#7dffef" : "#ff7ad9"} className="ww-glow-dot" />
    ))}
    <circle cx="258" cy="34" r="3.4" fill="#f4ffb0" />
  </svg>
);

export const AlienJelly = ({ top, left, width, delay = 0 }: { top: number; left: string; width: string; delay?: number }) => {
  const grad = useSvgId();
  return (
    <div
      className="ww-jelly ww-jelly--alien"
      style={{ top: `${top}vh`, left, width, "--delay": `${delay}s`, "--glow": "#9dff6a" } as CSSProperties}
    >
      <svg viewBox="0 0 90 150" className="ww-creature">
        <defs>
          <radialGradient id={grad} cx="0.5" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#f4ffb0" />
            <stop offset="1" stopColor="#6a2cff" />
          </radialGradient>
        </defs>
        {[16, 28, 40, 52, 64, 76].map((x, i) => (
          <path
            key={x}
            className="ww-tentacle"
            style={{ animationDelay: `${-i * 0.35}s` }}
            d={`M${x} 52 q ${i % 2 ? 8 : -8} 22 0 44 q ${i % 2 ? -8 : 8} 22 0 40`}
            stroke={i % 2 ? "#9dff6a" : "#c08cff"}
            strokeWidth={i === 2 || i === 3 ? 3.4 : 2.2}
            fill="none"
            strokeLinecap="round"
            opacity="0.8"
          />
        ))}
        <g className="ww-bell">
          <path d="M8 54 Q8 8 45 8 Q82 8 82 54 Q70 46 58 54 Q45 46 32 54 Q20 46 8 54 Z" fill={`url(#${grad})`} opacity="0.9" />
          <circle cx="32" cy="34" r="3.2" fill="#12081f" />
          <circle cx="45" cy="30" r="3.6" fill="#12081f" />
          <circle cx="58" cy="34" r="3.2" fill="#12081f" />
        </g>
      </svg>
    </div>
  );
};

export const RainbowFish = () => {
  const body = useSvgId();
  const belly = useSvgId();
  return (
    <svg viewBox="0 0 440 210" className="ww-creature ww-rainbow">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4fd8" />
          <stop offset="0.28" stopColor="#ffb703" />
          <stop offset="0.52" stopColor="#3dff9a" />
          <stop offset="0.76" stopColor="#3dc8ff" />
          <stop offset="1" stopColor="#8b5cff" />
        </linearGradient>
        <linearGradient id={belly} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4b0" />
          <stop offset="1" stopColor="#ff9ad5" />
        </linearGradient>
      </defs>
      <g className="ww-tail">
        <path d="M92 108 L18 42 Q48 108 16 172 Z" fill="#ff4fd8" />
        <path d="M92 108 L38 70 Q58 108 36 146 Z" fill="#ffe14a" />
      </g>
      <path d="M168 48 Q230 -8 292 52 Z" fill="#3dff9a" />
      <path d="M188 42 Q230 8 268 46" fill="#3dc8ff" />
      <ellipse cx="236" cy="112" rx="128" ry="62" fill={`url(#${body})`} />
      <path d="M128 128 Q236 188 348 124 Q236 158 128 128 Z" fill={`url(#${belly})`} opacity="0.9" />
      <path d="M150 86 Q236 62 330 90" fill="none" stroke="#fff" strokeWidth="7" opacity="0.28" />
      <circle cx="168" cy="96" r="9" fill="#ffe14a" />
      <circle cx="198" cy="78" r="7" fill="#ff4fd8" />
      <circle cx="232" cy="72" r="8" fill="#3dc8ff" />
      <circle cx="268" cy="80" r="6.5" fill="#3dff9a" />
      <circle cx="300" cy="98" r="7.5" fill="#ffb703" />
      <g className="ww-rainbow__antenna">
        <path d="M292 58 Q318 8 352 22" fill="none" stroke="#ffe14a" strokeWidth="5" strokeLinecap="round" />
        <circle cx="356" cy="22" r="9" fill="#ff4fd8" className="ww-glow-dot" />
        <path d="M318 54 Q338 18 368 40" fill="none" stroke="#3dff9a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="372" cy="42" r="7" fill="#3dc8ff" className="ww-glow-dot" />
      </g>
      <ellipse cx="318" cy="100" rx="18" ry="20" fill="#fff" />
      <ellipse cx="348" cy="108" rx="14" ry="16" fill="#fff" />
      <circle cx="322" cy="104" r="9" fill="#1a0830" />
      <circle cx="350" cy="111" r="7" fill="#1a0830" />
      <circle cx="325" cy="100" r="3.2" fill="#fff" />
      <circle cx="352.5" cy="108" r="2.4" fill="#fff" />
      <path d="M338 138 Q362 158 386 132" fill="none" stroke="#7a1848" strokeWidth="5" strokeLinecap="round" />
      <path d="M352 142 Q364 168 378 146" fill="#ff5a8a" />
      <g className="ww-fin">
        <path d="M230 138 Q196 188 262 168 Z" fill="#ffe14a" />
      </g>
    </svg>
  );
};

export const AbyssMonster = () => {
  const body = useSvgId();
  const maw = useSvgId();
  return (
    <svg viewBox="0 0 400 230" className="ww-creature ww-monster">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1030" />
          <stop offset="0.55" stopColor="#120814" />
          <stop offset="1" stopColor="#07040a" />
        </linearGradient>
        <radialGradient id={maw} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#6a1020" />
          <stop offset="1" stopColor="#1a0408" />
        </radialGradient>
      </defs>
      <g className="ww-tail">
        <path d="M78 118 L8 62 Q36 118 10 176 Z" fill="#1a0a1c" />
      </g>
      {[
        [118, 58],
        [156, 42],
        [198, 36],
        [240, 42],
        [278, 56],
      ].map(([x, y]) => (
        <path key={x} d={`M${x} ${y + 28} L${x - 8} ${y} L${x + 10} ${y + 26} Z`} fill="#3a1838" />
      ))}
      <path
        d="M70 120 C 78 58, 150 28, 230 40 C 300 50, 348 86, 356 122 C 350 168, 292 198, 214 200 C 132 202, 68 168, 70 120 Z"
        fill={`url(#${body})`}
      />
      <path d="M96 138 Q200 188 330 140 Q210 176 96 138 Z" fill="#1c0c18" opacity="0.8" />
      <g className="ww-monster__jaw">
        <path d="M248 118 Q318 108 372 128 Q348 176 292 186 Q250 176 248 118 Z" fill={`url(#${maw})`} />
        <path d="M258 124 l8 22 l8 -20 l8 24 l8 -22 l8 20 l8 -18 l8 22 l8 -16" fill="none" stroke="#f2efe6" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M262 168 l8 -20 l8 18 l8 -22 l8 20 l8 -18 l8 16 l8 -14" fill="none" stroke="#e8e0d0" strokeWidth="3" strokeLinejoin="round" />
      </g>
      <circle cx="214" cy="86" r="11" fill="#3a0810" />
      <circle cx="248" cy="78" r="13" fill="#3a0810" />
      <circle cx="282" cy="86" r="10" fill="#3a0810" />
      <circle cx="216" cy="86" r="5.5" fill="#ff2a3a" className="ww-glow-dot" />
      <circle cx="250" cy="78" r="6.5" fill="#ffef6a" className="ww-glow-dot" />
      <circle cx="284" cy="86" r="5" fill="#ff2a3a" className="ww-glow-dot" />
      <circle cx="218" cy="84" r="1.8" fill="#fff" />
      <circle cx="252" cy="76" r="2" fill="#fff" />
      <path d="M188 108 Q230 96 268 112" fill="none" stroke="#5a2038" strokeWidth="3" opacity="0.7" />
      <g className="ww-monster__arms">
        <path d="M150 168 Q128 214 168 206" fill="none" stroke="#2a1028" strokeWidth="10" strokeLinecap="round" />
        <path d="M188 176 Q176 222 214 210" fill="none" stroke="#2a1028" strokeWidth="9" strokeLinecap="round" />
        <path d="M226 174 Q248 220 214 214" fill="none" stroke="#241022" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  );
};

export const TreasureFloor = () => {
  const rock = useSvgId();
  const chestGlow = useSvgId();
  return (
    <div className="ww-treasure">
      <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className="ww-floor__svg" aria-hidden>
        <defs>
          <linearGradient id={rock} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#14081c" />
            <stop offset="1" stopColor="#050208" />
          </linearGradient>
          <radialGradient id={chestGlow}>
            <stop offset="0" stopColor="#ffe08a" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ffb84a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M0 250 Q180 160 340 230 Q500 140 680 240 L680 330 L0 330 Z" fill="#0a0612" />
        <path d="M760 330 Q900 180 1080 230 Q1240 150 1440 220 L1440 330 Z" fill="#0a0612" />
        <path d="M0 312 Q360 268 720 304 T1440 286 L1440 400 L0 400 Z" fill={`url(#${rock})`} />
        <g className="ww-chest">
          <ellipse cx="720" cy="268" rx="110" ry="70" fill={`url(#${chestGlow})`} className="ww-chest__glow" />
          <rect x="676" y="282" width="88" height="48" rx="5" fill="#3a2412" />
          <path d="M676 282 L684 252 Q720 238 756 252 L764 282 Z" fill="#4b2f17" transform="rotate(-10 676 282)" />
          <rect x="676" y="282" width="88" height="48" rx="5" fill="none" stroke="#c9a43a" strokeWidth="3" />
          <rect x="714" y="294" width="12" height="14" rx="2" fill="#c9a43a" />
          <circle cx="702" cy="280" r="4.2" fill="#ffe08a" />
          <circle cx="718" cy="276" r="3.6" fill="#ffe08a" />
          <circle cx="734" cy="281" r="4.2" fill="#ffd25a" />
        </g>
      </svg>
    </div>
  );
};
