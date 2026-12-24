type PlanetAmbienceProps = {
  climate: "dusk" | "nebula" | "ice" | "ocean" | "alpine";
};

const SNOW = Array.from({ length: 48 }, (_, i) => ({
  left: `${(i * 17) % 100}%`,
  delay: `${-((i * 0.37) % 8)}s`,
  duration: `${7 + (i % 5)}s`,
  size: 2 + (i % 4),
}));

const STARS = Array.from({ length: 42 }, (_, i) => ({
  left: `${(i * 23 + 7) % 100}%`,
  top: `${(i * 13) % 48}%`,
  delay: `${-((i * 0.4) % 4)}s`,
}));

/** Illustrated backdrop for the planets that aren't a full landscape of their own. */
const PlanetAmbience = ({ climate }: PlanetAmbienceProps) => {
  if (climate === "dusk") {
    return (
      <div className="ambience ambience--dusk" aria-hidden>
        {STARS.map((star, i) => (
          <span
            key={i}
            className="ambience__star"
            style={{ left: star.left, top: star.top, animationDelay: star.delay }}
          />
        ))}
        <span className="ambience__moon" />
        <svg className="ambience__scene" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="dusk-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6a3a68" />
              <stop offset="100%" stopColor="#1a0c22" />
            </linearGradient>
          </defs>
          <path fill="#2a1434" d="M0 292 L90 274 160 290 240 248 310 286 400 258 480 294 560 250 650 288 740 262 830 296 920 252 1010 286 1100 260 1190 294 1280 248 1360 282 1440 268 V340 H0 Z" />
          <g fill="#140818">
            <path d="M1128 214 L1152 196 L1160 216 L1166 250 L1154 328 L1132 328 L1124 250 Z" />
            <path d="M1136 226 h16 M1134 244 h18 M1132 264 h20 M1132 286 h20 M1132 306 h18" stroke="#ffd7a8" strokeWidth="1.6" opacity="0.7" />
          </g>
          <rect x="0" y="328" width="1440" height="100" fill="url(#dusk-water)" />
          <g opacity="0.28" transform="translate(0 600) scale(1 -1)">
            <path fill="#ffb0d8" d="M0 250 L80 230 140 248 210 190 260 240 340 210 400 250 470 180 530 230 620 200 700 250 780 170 860 230 940 190 1020 240 1100 200 1180 245 1280 185 1360 230 1440 210 V320 H0 Z" />
          </g>
          <g className="ambience__lights" fill="#ffd7a8">
            <circle cx="180" cy="236" r="2.2" />
            <circle cx="250" cy="228" r="2" />
            <circle cx="410" cy="232" r="2.4" />
            <circle cx="560" cy="224" r="2" />
            <circle cx="820" cy="220" r="2.2" />
            <circle cx="1080" cy="230" r="2" />
            <circle cx="1240" cy="226" r="2.3" />
          </g>
        </svg>
        <span className="ambience__note ambience__note--one">♪</span>
        <span className="ambience__note ambience__note--two">♫</span>
      </div>
    );
  }

  if (climate === "ice") {
    return (
      <div className="ambience ambience--ice" aria-hidden>
        <span className="ambience__aurora ambience__aurora--one" />
        <span className="ambience__aurora ambience__aurora--two" />
        {SNOW.map((flake, i) => (
          <span
            key={i}
            className="ambience__flake"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          />
        ))}
        <svg className="ambience__scene" viewBox="0 0 1440 280" preserveAspectRatio="xMidYMax slice">
          <path fill="#0c2a3a" d="M0 160 L120 90 220 140 340 60 470 130 620 50 760 120 900 40 1040 120 1180 70 1320 130 1440 90 V280 H0 Z" />
          <path fill="#d8f4ff" opacity="0.7" d="M340 60 L372 100 356 92 470 130 410 96 Z M900 40 L934 86 918 78 1040 120 980 82 Z" />
          <path fill="#143848" d="M0 190 Q360 160 720 188 T1440 176 V280 H0 Z" />
        </svg>
      </div>
    );
  }

  return null;
};

export default PlanetAmbience;
