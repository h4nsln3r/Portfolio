import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
} from "react";
import { Canvas } from "@react-three/fiber";
import { allBodies, sun } from "./bodies";
import type { Phase, SystemRefs } from "./system";
import Scene from "./Scene";
import PlanetPanel from "./PlanetPanel";
import { setSpaceScrollLocked } from "../../hooks/useSpaceScroll";
import "./solarsystem.scss";

const SolarSystem = () => {
  const [phase, setPhase] = useState<Phase>("orbit");
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const [inFlight, setInFlight] = useState(false);
  const [dragging, setDragging] = useState(false);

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
  const isFocused = phase !== "orbit";
  const isInteractive = phase === "orbit" && !inFlight;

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
    (id: string | null) => setHovered(inFlight ? null : id),
    [inFlight]
  );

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
        camera={{ position: [0, 45, 95], fov: 45, near: 0.1, far: 600 }}
        dpr={[1, 2]}
        frameloop={phase === "inside" ? "never" : "always"}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Scene
            phase={phase}
            interactive={isInteractive}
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
        <h2 className="solar__name">{sun.name}</h2>
        <p className="solar__role">{sun.tagline}</p>
      </div>

      <nav className="solar__hud" aria-label="Planeter">
        {allBodies.map((body) => {
          const Icon = body.icon;
          return (
            <button
              key={body.id}
              type="button"
              className={`solar__hud-item ${hovered === body.id ? "is-active" : ""}`}
              style={{ "--glow": body.glow } as CSSProperties}
              onMouseEnter={() => setHovered(body.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(body.id)}
              onBlur={() => setHovered(null)}
              onClick={() => handleSelect(body.id)}
            >
              <Icon aria-hidden />
              <span>{body.id === sun.id ? "Om mig" : body.name}</span>
            </button>
          );
        })}
      </nav>

      <a className="solar__scroll" href="#work" aria-label="Scrolla till projekt">
        <span />
      </a>

      {selectedBody && (phase === "inside" || phase === "returning") && (
        <PlanetPanel
          key={selectedBody.id}
          body={selectedBody}
          closing={phase === "returning"}
          onClose={handleClose}
        />
      )}
    </section>
  );
};

export default SolarSystem;
