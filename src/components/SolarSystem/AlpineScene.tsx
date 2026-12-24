type PineProps = {
  x: number;
  ground: number;
  h: number;
  fill: string;
};

const pine = ({ x, ground, h, fill }: PineProps) => {
  const w = h * 0.38;
  const top = ground - h;
  return (
    <g key={`${x}-${ground}-${h}`}>
      <rect x={x - h * 0.03} y={ground - h * 0.14} width={h * 0.06} height={h * 0.14} fill="#2c2118" />
      <path d={`M${x} ${top} L${x + w * 0.5} ${top + h * 0.36} L${x - w * 0.5} ${top + h * 0.36} Z`} fill={fill} />
      <path d={`M${x} ${top + h * 0.2} L${x + w * 0.7} ${top + h * 0.6} L${x - w * 0.7} ${top + h * 0.6} Z`} fill={fill} />
      <path d={`M${x} ${top + h * 0.44} L${x + w} ${ground} L${x - w} ${ground} Z`} fill={fill} />
    </g>
  );
};

const band = (count: number, ground: number, minH: number, span: number, fills: string[]) =>
  Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.4) / count) * 1500 - 30 + ((i * 17) % 13) - 6;
    const h = minH + ((i * 29) % span);
    return pine({ x, ground, h, fill: fills[i % fills.length] });
  });

export type PeakArt = {
  body: string;
  light: string;
  shade: string;
  snow: string;
  ridge: string;
};

/** Five project summits, drawn as one continuous range. */
export const PROJECT_PEAKS: PeakArt[] = [
  {
    body: "M-20 640 L90 470 L150 520 L250 300 L330 420 L400 380 L500 640 Z",
    light: "M-20 640 L90 470 L150 520 L250 300 L250 640 Z",
    shade: "M250 300 L330 420 L400 380 L500 640 L250 640 Z",
    snow: "M214 362 L250 300 L286 366 L262 352 L238 378 Z",
    ridge: "M90 470 L150 520 L250 300 L330 420",
  },
  {
    body: "M280 640 L390 430 L450 480 L540 210 L620 360 L690 320 L800 640 Z",
    light: "M280 640 L390 430 L450 480 L540 210 L540 640 Z",
    shade: "M540 210 L620 360 L690 320 L800 640 L540 640 Z",
    snow: "M498 278 L540 210 L582 282 L556 266 L528 298 Z",
    ridge: "M390 430 L450 480 L540 210 L620 360",
  },
  {
    body: "M560 640 L680 390 L750 450 L860 120 L960 330 L1030 280 L1160 640 Z",
    light: "M560 640 L680 390 L750 450 L860 120 L860 640 Z",
    shade: "M860 120 L960 330 L1030 280 L1160 640 L860 640 Z",
    snow: "M812 208 L860 120 L910 212 L882 194 L850 230 Z",
    ridge: "M680 390 L750 450 L860 120 L960 330",
  },
  {
    body: "M900 640 L1010 420 L1070 470 L1160 230 L1240 370 L1310 330 L1420 640 Z",
    light: "M900 640 L1010 420 L1070 470 L1160 230 L1160 640 Z",
    shade: "M1160 230 L1240 370 L1310 330 L1420 640 L1160 640 Z",
    snow: "M1118 296 L1160 230 L1202 300 L1176 284 L1148 316 Z",
    ridge: "M1010 420 L1070 470 L1160 230 L1240 370",
  },
  {
    body: "M1180 640 L1270 460 L1320 500 L1400 290 L1460 400 L1510 370 L1580 640 Z",
    light: "M1180 640 L1270 460 L1320 500 L1400 290 L1400 640 Z",
    shade: "M1400 290 L1460 400 L1510 370 L1580 640 L1400 640 Z",
    snow: "M1364 348 L1400 290 L1434 352 L1412 338 L1388 364 Z",
    ridge: "M1270 460 L1320 500 L1400 290 L1460 400",
  },
];

type AlpineSceneProps = {
  active?: number | null;
};

const ROCK = [
  ["#c5d8e6", "#6f93a8", "#3f6074"],
  ["#d2e2ec", "#7a9db0", "#47687a"],
  ["#dceaf2", "#86a8ba", "#4e7084"],
  ["#c9dbe8", "#7396aa", "#426274"],
  ["#d0e0ea", "#789aac", "#456676"],
];

/** Painted alpine valley. Project peaks are part of the range, not separate cutouts. */
const AlpineScene = ({ active = null }: AlpineSceneProps) => (
  <svg className="alpine-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden>
    <defs>
      <linearGradient id="alp-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6eadd8" />
        <stop offset="38%" stopColor="#b9d8ee" />
        <stop offset="72%" stopColor="#e4f1f6" />
        <stop offset="100%" stopColor="#f4fafb" />
      </linearGradient>
      <radialGradient id="alp-sun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fffaf0" />
        <stop offset="40%" stopColor="#ffe6bc" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#ffe6bc" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="alp-lake" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9ec9d4" />
        <stop offset="40%" stopColor="#4f8ea0" />
        <stop offset="100%" stopColor="#1a4654" />
      </linearGradient>
      <linearGradient id="alp-meadow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7d9a6c" />
        <stop offset="100%" stopColor="#3f5a42" />
      </linearGradient>
      <linearGradient id="alp-haze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e7f3f8" stopOpacity="0" />
        <stop offset="100%" stopColor="#d5e6ee" stopOpacity="0.55" />
      </linearGradient>
      {PROJECT_PEAKS.map((_, i) => (
        <linearGradient key={i} id={`alp-rock-${i}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={ROCK[i][0]} />
          <stop offset="55%" stopColor={ROCK[i][1]} />
          <stop offset="100%" stopColor={ROCK[i][2]} />
        </linearGradient>
      ))}
    </defs>

    <rect width="1440" height="900" fill="url(#alp-sky)" />
    <circle cx="1160" cy="108" r="150" fill="url(#alp-sun)" />
    <circle cx="1160" cy="108" r="26" fill="#fff8ec" />

    <g className="alpine-scene__clouds" fill="#fff">
      <ellipse cx="280" cy="118" rx="100" ry="20" opacity="0.7" />
      <ellipse cx="340" cy="108" rx="54" ry="16" opacity="0.65" />
      <ellipse cx="860" cy="86" rx="120" ry="18" opacity="0.55" />
      <ellipse cx="920" cy="78" rx="60" ry="14" opacity="0.5" />
    </g>

    <g className="alpine-scene__birds" fill="none" stroke="#345064" strokeWidth="2.2" strokeLinecap="round">
      <path d="M470 150 q9 -9 18 0 q9 -9 18 0" />
      <path d="M512 166 q7 -7 14 0 q7 -7 14 0" />
    </g>

    {/* Far hazy ridge behind the project summits */}
    <path
      fill="#9eb8c8"
      opacity="0.45"
      d="M0 400 L160 330 280 370 420 290 560 350 720 270 880 340 1040 280 1200 350 1360 300 1440 340 V520 H0 Z"
    />

    <g transform="translate(0 128)">
      {PROJECT_PEAKS.map((peak, i) => (
        <g key={i} className={`alpine-scene__peak ${active === i ? "is-active" : ""}`} opacity={active === null || active === i ? 1 : 0.42}>
          <path d={peak.body} fill={`url(#alp-rock-${i})`} />
          <path d={peak.light} fill="#fff" opacity="0.12" />
          <path d={peak.shade} fill="#1a3040" opacity="0.28" />
          <path d={peak.snow} fill="#f7fbfd" />
          <path d={peak.ridge} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
    </g>

    <rect x="0" y="560" width="1440" height="120" fill="url(#alp-haze)" />

    <path fill="url(#alp-meadow)" d="M0 600 Q360 575 720 598 T1440 582 V760 H0 Z" />
    <g opacity="0.55">{band(28, 640, 48, 22, ["#5d7d64", "#4e6c56"])}</g>
    <g>{band(36, 700, 72, 30, ["#2a4a38", "#1f3a2c", "#345844"])}</g>
    <g>{band(30, 748, 96, 34, ["#14281c", "#0e1c14", "#1a3324"])}</g>

    {/* Shore and lake stay in the valley — the water never climbs the peaks. */}
    <path fill="#d7c4a0" d="M0 742 Q280 722 560 740 T1120 734 T1440 748 V778 H0 Z" />
    <ellipse cx="220" cy="748" rx="34" ry="9" fill="#8f8676" />
    <ellipse cx="1100" cy="750" rx="42" ry="10" fill="#7d7668" />

    <path
      fill="url(#alp-lake)"
      d="M0 768
        C180 752 340 778 520 760
        S860 748 1040 766
        S1280 790 1440 762
        L1440 900 L0 900 Z"
    />
    <path
      fill="#fff"
      opacity="0.14"
      d="M80 790 C240 776 420 798 600 782 S980 770 1180 788 C980 808 700 800 420 812 S80 800 80 790 Z"
    />
    <g className="alpine-scene__ripples" fill="none" stroke="rgba(235, 250, 255, 0.38)" strokeWidth="2">
      <path d="M60 820 Q240 808 420 822 T780 816 T1140 824 T1380 814" />
      <path d="M40 862 Q260 850 500 864 T960 856 T1400 868" />
    </g>
  </svg>
);

export default AlpineScene;
