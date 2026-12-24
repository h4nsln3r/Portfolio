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
  { x: 760, color: "#ff8bd8" },
  { x: 1260, color: "#9dff8a" },
];

export const Seafloor = () => {
  const sand = useSvgId();
  const chestGlow = useSvgId();
  return (
    <div className="ww-floor">
      <svg viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" className="ww-floor__svg">
        <defs>
          <linearGradient id={sand} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0c1d30" />
            <stop offset="1" stopColor="#03070d" />
          </linearGradient>
          <radialGradient id={chestGlow}>
            <stop offset="0" stopColor="#ffe08a" stopOpacity="0.7" />
            <stop offset="1" stopColor="#ffb84a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M0 260 Q140 170 260 230 Q380 150 520 240 Q600 290 660 330 L0 330 Z" fill="#06101d" />
        <path d="M800 330 Q880 290 940 250 Q1060 150 1180 220 Q1300 160 1440 230 L1440 330 Z" fill="#06101d" />
        {KELP.map(({ x, h, delay }) => (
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
        <path d="M0 312 Q360 270 720 300 T1440 290 L1440 400 L0 400 Z" fill={`url(#${sand})`} />
        <path d="M560 318 l-10 -40 m10 40 l14 -52 l-6 -18 m6 18 l12 -10 m-12 52 l26 -30" stroke="#4a1d45" strokeWidth="7" strokeLinecap="round" fill="none" />
        {ANEMONES.map(({ x, color }, i) => (
          <g key={x} className="ww-anemone" style={{ animationDelay: `${-i * 0.8}s`, color }}>
            {[-24, -12, 0, 12, 24].map((spread) => (
              <g key={spread}>
                <path d={`M${x} 316 Q${x + spread * 0.4} 296 ${x + spread} 284`} stroke={color} strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.55" />
                <circle cx={x + spread} cy={284} r="4" fill={color} />
              </g>
            ))}
          </g>
        ))}
        <g className="ww-chest">
          <ellipse cx="960" cy="272" rx="90" ry="60" fill={`url(#${chestGlow})`} className="ww-chest__glow" />
          <rect x="920" y="282" width="80" height="44" rx="5" fill="#3a2412" />
          <path d="M920 282 L926 256 Q960 244 994 256 L1000 282 Z" fill="#4b2f17" transform="rotate(-10 920 282)" />
          <rect x="920" y="282" width="80" height="44" rx="5" fill="none" stroke="#c9a43a" strokeWidth="3" />
          <rect x="954" y="292" width="12" height="14" rx="2" fill="#c9a43a" />
          <circle cx="944" cy="281" r="4" fill="#ffe08a" />
          <circle cx="958" cy="278" r="3.5" fill="#ffe08a" />
          <circle cx="972" cy="282" r="4" fill="#ffd25a" />
        </g>
      </svg>
      <Crab />
    </div>
  );
};
