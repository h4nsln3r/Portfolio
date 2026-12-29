import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { getPlanets, sun, sunText } from "./bodies";
import type { Phase, SystemRefs } from "./system";
import Scene from "./Scene";
import PlanetPanel from "./PlanetPanel";
import TargetReadout, { type ReadoutTarget } from "./TargetReadout";
import WaterWorld from "./WaterWorld";
import DiveBubbles from "./DiveBubbles";
import { onLandingRequest, onOverviewRequest } from "./landing";
import { scrollSpaceToTop, setSpaceScrollLocked } from "../../hooks/useSpaceScroll";
import { markReady } from "../Preloader/loading";
import { Link } from "react-router-dom";
import { useLang, type Lang } from "../../i18n/language";
import "./solarsystem.scss";

const copy: Record<
  Lang,
  {
    role: string;
    place: string;
    planet: string;
    land: string;
    dive: string;
    label: string;
    cv: string;
    cvLabel: string;
  }
> = {
  sv: {
    role: "Webbutvecklare",
    place: "Malmö",
    planet: "Planet",
    land: "Tryck för att landa",
    dive: "Tryck för att dyka",
    label: "Solsystem",
    cv: "CV",
    cvLabel: "Öppna CV",
  },
  en: {
    role: "Web Developer",
    place: "Malmö",
    planet: "Planet",
    land: "Click to land",
    dive: "Click to dive",
    label: "Solar system",
    cv: "CV",
    cvLabel: "Open CV",
  },
};

// Shaders compile on the first frames, so wait for a few to settle before revealing the scene.
const SceneReady = ({ onReady }: { onReady: () => void }) => {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 4) {
      markReady("scene");
      onReady();
    }
  });
  return null;
};

const SolarSystem = () => {
  const { lang } = useLang();
  const t = copy[lang];
  const [phase, setPhase] = useState<Phase>("orbit");
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [inFlight, setInFlight] = useState(false);
  const [awayFromHome, setAwayFromHome] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [compact, setCompact] = useState(
    () => window.matchMedia("(max-width: 900px)").matches
  );
  const coarsePointer = useRef(
    window.matchMedia("(hover: none) and (pointer: coarse)").matches
  );
  const hoverClear = useRef<number | null>(null);
  const queuedLanding = useRef<string | null>(null);
  const phaseRef = useRef(phase);
  const selectedRef = useRef(selected);
  phaseRef.current = phase;
  selectedRef.current = selected;

  const system = useMemo<SystemRefs>(
    () => ({
      clock: { current: 0 },
      timeScale: { current: 1 },
      scroll: { current: 0 },
      registry: new Map(),
    }),
    []
  );

  const bodies = getPlanets(lang);
  const selectedBody = bodies.find((body) => body.id === selected);
  const hoveredBody = bodies.find((body) => body.id === hovered) ?? null;
  const readoutTarget: ReadoutTarget | null =
    hovered === sun.id
      ? {
          id: sun.id,
          title: sunText[lang].name,
          text: sunText[lang].teaser,
          colors: sun.colors,
          glow: sun.glow,
        }
      : hoveredBody && {
          id: hoveredBody.id,
          title: `${t.planet}: ${hoveredBody.name}`,
          text: hoveredBody.teaser,
          hint: hoveredBody.underwater ? t.dive : t.land,
          colors: hoveredBody.colors,
          glow: hoveredBody.glow,
        };
  const isFocused = phase !== "orbit";
  const isInteractive = phase === "orbit" && !inFlight;
  const isAbyss = selectedBody?.underwater === true;

  const handleSelect = useCallback(
    (id: string) => {
      if (phase !== "orbit" || inFlight) return;
      setHovered(null);
      setSelected(id);
      setPhase("diving");
    },
    [phase, inFlight]
  );

  const land = useCallback(
    (id: string) => {
      scrollSpaceToTop();
      system.scroll.current = 0;
      setInFlight(false);
      setHovered(null);
      setSelected(id);
      setPhase("diving");
    },
    [system]
  );

  const handleHover = useCallback(
    (id: string | null) => {
      if (coarsePointer.current) return;
      if (inFlight) {
        setHovered(null);
        return;
      }
      if (hoverClear.current) window.clearTimeout(hoverClear.current);
      if (id) {
        setHovered(id);
        return;
      }
      hoverClear.current = window.setTimeout(() => setHovered(null), 120);
    },
    [inFlight]
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const updateViewport = () => setCompact(media.matches);
    updateViewport();
    media.addEventListener("change", updateViewport);
    return () => media.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    const update = () => {
      system.scroll.current = window.scrollY / window.innerHeight;
      // Lock planet interaction once the voyage pulls away a bit.
      setInFlight(system.scroll.current > 0.9);
      // Name stays through the wide framing; fades only deep into the voyage.
      setAwayFromHome(system.scroll.current > 4.4);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [system]);

  // Planets register their positions on mount, so wait for the scene before flying anywhere.
  useEffect(() => {
    if (!sceneReady) return;
    return onLandingRequest((id) => {
      const current = phaseRef.current;
      if (current === "orbit") {
        land(id);
        return;
      }
      if (selectedRef.current === id && current !== "returning") return;
      queuedLanding.current = id;
      if (current === "inside") setPhase("returning");
    });
  }, [sceneReady, land]);

  const returnToSpace = useCallback(() => {
    queuedLanding.current = null;
    scrollSpaceToTop();
    system.scroll.current = 0;
    setInFlight(false);
    setAwayFromHome(false);
    setHovered(null);
    const current = phaseRef.current;
    if (current === "inside" || current === "diving") setPhase("returning");
  }, [system]);

  useEffect(() => {
    if (!sceneReady) return;
    return onOverviewRequest(returnToSpace);
  }, [sceneReady, returnToSpace]);

  const handleSceneReady = useCallback(() => setSceneReady(true), []);
  const handleDiveComplete = useCallback(
    () => setPhase(queuedLanding.current ? "returning" : "inside"),
    []
  );
  const handleClose = useCallback(() => setPhase("returning"), []);
  const handleReturnComplete = useCallback(() => {
    setPhase("orbit");
    setSelected(null);
    const next = queuedLanding.current;
    if (next) {
      queuedLanding.current = null;
      land(next);
    }
  }, [land]);

  useEffect(() => {
    if (!dragging) return;
    const stop = () => setDragging(false);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [dragging]);

  useEffect(() => {
    if (!isFocused) return;
    document.documentElement.classList.add("is-space-locked");
    setSpaceScrollLocked(true);
    return () => {
      document.documentElement.classList.remove("is-space-locked");
      setSpaceScrollLocked(false);
    };
  }, [isFocused]);

  useEffect(() => {
    if (phase !== "inside") return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [phase, handleClose]);

  const stateClasses = [
    isFocused && "is-focused",
    awayFromHome && "is-in-flight",
    hovered && isInteractive && "is-hovering",
    dragging && "is-dragging",
    isAbyss && phase !== "orbit" && "is-abyss",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={`solar ${stateClasses}`}
      aria-label={t.label}
      onPointerDown={(event) => {
        if (event.target instanceof HTMLCanvasElement) setDragging(true);
      }}
    >
      <Canvas
        className="solar__canvas"
        camera={{ position: [0, 38, 78], fov: 45, near: 0.15, far: 4000 }}
        dpr={compact ? [1, 1.5] : [1, 2]}
        frameloop={phase === "inside" ? "never" : "always"}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Scene
            phase={phase}
            system={system}
            hovered={hovered}
            selected={selected}
            onHover={handleHover}
            onSelect={handleSelect}
            onDiveComplete={handleDiveComplete}
            onReturnComplete={handleReturnComplete}
          />
          <SceneReady onReady={handleSceneReady} />
        </Suspense>
      </Canvas>

      <div className="solar__intro">
        <div className="solar__headline">
          <p className="solar__mark" aria-hidden="true">
            <span className="solar__orbit" />
            <span className="solar__spark" />
          </p>
          <h1 className="solar__id">
            <span className="solar__person">Hannes Linnér</span>
            <span className="solar__role">{t.role}</span>
            <span className="solar__place">{t.place}</span>
          </h1>
          <Link to="/cv" className="header__cv solar__cv" aria-label={t.cvLabel}>
            {t.cv}
          </Link>
        </div>
        <TargetReadout target={isInteractive ? readoutTarget : null} />
      </div>

      <div className="solar__scroll" aria-hidden="true">
        <span />
      </div>

      {isAbyss && phase !== "orbit" && <DiveBubbles surfaced={phase !== "diving"} />}

      {selectedBody &&
        (phase === "inside" || phase === "returning") &&
        (selectedBody.underwater ? (
          <WaterWorld
            key={selectedBody.id}
            body={selectedBody}
            closing={phase === "returning"}
            onClose={handleClose}
          />
        ) : (
          <PlanetPanel
            key={selectedBody.id}
            body={selectedBody}
            closing={phase === "returning"}
            onClose={handleClose}
          />
        ))}
    </section>
  );
};

export default SolarSystem;
