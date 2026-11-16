import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { allBodies } from "./bodies";
import type { Phase, SystemRefs } from "./system";
import Scene from "./Scene";
import PlanetPanel from "./PlanetPanel";
import TargetReadout from "./TargetReadout";
import WaterWorld from "./WaterWorld";
import { setSpaceScrollLocked } from "../../hooks/useSpaceScroll";
import "./solarsystem.scss";

const SolarSystem = () => {
  const [phase, setPhase] = useState<Phase>("orbit");
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [inFlight, setInFlight] = useState(false);
  const [dragging, setDragging] = useState(false);
  const hoverClear = useRef<number | null>(null);

  const system = useMemo<SystemRefs>(
    () => ({
      clock: { current: 0 },
      timeScale: { current: 1 },
      scroll: { current: 0 },
      registry: new Map(),
    }),
    []
  );

  const selectedBody = allBodies.find((body) => body.id === selected);
  const hoveredBody = allBodies.find((body) => body.id === hovered) ?? null;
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

  const handleHover = useCallback(
    (id: string | null) => {
      if (inFlight) {
        setHovered(null);
        return;
      }
      if (hoverClear.current) window.clearTimeout(hoverClear.current);
      if (id) {
        setHovered(id);
        return;
      }
      // Keep the readout alive long enough to move the cursor onto it.
      hoverClear.current = window.setTimeout(() => setHovered(null), 280);
    },
    [inFlight]
  );

  const keepHover = useCallback((id: string) => {
    if (hoverClear.current) window.clearTimeout(hoverClear.current);
    setHovered(id);
  }, []);

  const releaseHover = useCallback(() => {
    if (hoverClear.current) window.clearTimeout(hoverClear.current);
    hoverClear.current = window.setTimeout(() => setHovered(null), 120);
  }, []);

  useEffect(() => {
    const update = () => {
      system.scroll.current = window.scrollY / window.innerHeight;
      setInFlight(system.scroll.current > 0.25);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [system]);

  const handleDiveComplete = useCallback(() => setPhase("inside"), []);
  const handleClose = useCallback(() => setPhase("returning"), []);
  const handleReturnComplete = useCallback(() => {
    setPhase("orbit");
    setSelected(null);
  }, []);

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
    inFlight && "is-in-flight",
    hovered && isInteractive && "is-hovering",
    dragging && "is-dragging",
    isAbyss && phase !== "orbit" && "is-abyss",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={`solar ${stateClasses}`}
      aria-label="Solsystem"
      onPointerDown={(event) => {
        if (event.target instanceof HTMLCanvasElement) setDragging(true);
      }}
    >
      <Canvas
        className="solar__canvas"
        camera={{ position: [0, 45, 95], fov: 45, near: 0.15, far: 4000 }}
        dpr={[1, 2]}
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
        </Suspense>
      </Canvas>

      <div className="solar__intro">
        <div className="solar__headline">
          <p className="solar__mark" aria-hidden="true">
            <span className="solar__orbit" />
            <span className="solar__spark" />
          </p>
          <h1 className="solar__id">
            <span className="solar__person">hannes linnér</span>
            <span className="solar__role">webbutvecklare</span>
            <span className="solar__place">malmö</span>
          </h1>
        </div>
        <TargetReadout
          body={isInteractive ? hoveredBody : null}
          onLand={handleSelect}
          onKeep={keepHover}
          onRelease={releaseHover}
        />
      </div>

      <div className="solar__scroll" aria-hidden="true">
        <span />
      </div>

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
