import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, Spherical, Vector3, type PerspectiveCamera } from "three";
import gsap from "gsap";
import { planets } from "./bodies";
import { HOVER_SCALE, OCEAN_DIVE_SECONDS, type Phase, type SystemRefs } from "./system";
import { VOYAGE_SCROLL } from "./voyage";

const HOME_FOV = 45;
const FAR_RADIUS = 420;
const MAX_WARP_FOV = 16;
const RETURN_SPREAD = 18;
const MAX_FRAME_DELTA = 1 / 20;
/** Default framing — farther from the planets, where the name/HUD lives. */
const VIEW_RADIUS_DESKTOP = 52;
const VIEW_RADIUS_TABLET = 58;
const VIEW_RADIUS_MOBILE = 72;
/** Optional closer inspect zoom (mouse wheel at top of page). */
const CLOSE_RADIUS_DESKTOP = 14;
const CLOSE_RADIUS_TABLET = 17;
const CLOSE_RADIUS_MOBILE = 22;

/** Slow drift early, then a hard plunge into the planet. */
const approachEase = (t: number) => {
  const x = MathUtils.clamp(t, 0, 1);
  if (x < 0.58) {
    const u = x / 0.58;
    return 0.16 * u * u;
  }
  const u = (x - 0.58) / 0.42;
  return 0.16 + 0.84 * (u * u * (2.2 - 1.2 * u));
};

type CameraRigProps = {
  phase: Phase;
  hovered: string | null;
  selected: string | null;
  selectedRadius: number;
  system: SystemRefs;
  onSelect: (id: string) => void;
  onDiveComplete: () => void;
  onReturnComplete: () => void;
};

const CameraRig = ({
  phase,
  hovered,
  selected,
  selectedRadius,
  system,
  onSelect,
  onDiveComplete,
  onReturnComplete,
}: CameraRigProps) => {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const gl = useThree((state) => state.gl);
  const size = useThree((state) => state.size);

  const orbit = useRef({ theta: 0.5, phi: 1.12, dragging: false, lastX: 0, lastY: 0, velocity: 0 });
  const lookAt = useRef(new Vector3());
  const spherical = useRef(new Spherical());
  const desired = useRef(new Vector3());
  const desiredLook = useRef(new Vector3());
  const planetWorld = useRef(new Vector3());
  const approachDir = useRef(new Vector3());
  const origin = useRef(new Vector3());
  const intro = useRef(true);
  const lastScroll = useRef(0);
  const warp = useRef(0);
  const zoom = useRef(0);
  /** 0 = default far framing with name, 1 = closer inspect / approach. */
  const inspect = useRef(0);
  /** Planet locked in when zoom-in starts while hovering it. */
  const approachId = useRef<string | null>(null);
  const landingArmed = useRef(false);
  const phaseRef = useRef(phase);
  const hoveredRef = useRef(hovered);
  const onSelectRef = useRef(onSelect);
  phaseRef.current = phase;
  hoveredRef.current = hovered;
  onSelectRef.current = onSelect;

  const isPortrait = size.width < size.height;
  const isNarrow = size.width < 1100;
  const viewRadius = isPortrait
    ? VIEW_RADIUS_MOBILE
    : isNarrow
      ? VIEW_RADIUS_TABLET
      : VIEW_RADIUS_DESKTOP;
  const closeRadius = isPortrait
    ? CLOSE_RADIUS_MOBILE
    : isNarrow
      ? CLOSE_RADIUS_TABLET
      : CLOSE_RADIUS_DESKTOP;

  const computeHome = (pointerX: number, pointerY: number) => {
    const { theta, phi } = orbit.current;
    const scroll = Math.max(system.scroll.current, 0);
    const pull = MathUtils.smootherstep(MathUtils.clamp(scroll / VOYAGE_SCROLL, 0, 1), 0, 1);
    zoom.current = pull;

    // Voyage wins once you leave the top; otherwise wheel can pull in closer.
    const inspectAmount = pull > 0.02 ? 0 : inspect.current;
    const targetId = approachId.current;
    const targetNode = targetId ? system.registry.get(targetId) : undefined;

    if (targetNode && inspectAmount > 0.001) {
      targetNode.getWorldPosition(planetWorld.current);
      const planetSize = planets.find((planet) => planet.id === targetId)?.size ?? 0.6;
      const nearDist = Math.max(planetSize * 2.8, 1.35);
      const farApproach = viewRadius * 0.92;
      // Keep approaching from the side the camera already sits on.
      approachDir.current.copy(camera.position).sub(planetWorld.current);
      if (approachDir.current.lengthSq() < 1e-4) {
        approachDir.current.set(0.35, 0.25, 1);
      }
      approachDir.current.normalize();

      const travel = approachEase(inspectAmount);
      const dist = MathUtils.lerp(farApproach, nearDist, travel);
      desired.current.copy(planetWorld.current).addScaledVector(approachDir.current, dist);
      // Soften voyage pull if somehow mixed in.
      if (pull > 0) {
        spherical.current.set(
          MathUtils.lerp(desired.current.length(), FAR_RADIUS, pull),
          0.86,
          theta
        );
        desired.current.setFromSpherical(spherical.current);
      }
      desiredLook.current.lerpVectors(
        origin.current,
        planetWorld.current,
        Math.min(1, 0.2 + travel * 0.95)
      );
      return desired.current;
    }

    const homeRadius = MathUtils.lerp(viewRadius, closeRadius, inspectAmount);
    const basePhi = MathUtils.clamp(phi - pointerY * 0.08, 0.5, 1.48);
    spherical.current.set(
      MathUtils.lerp(homeRadius, FAR_RADIUS, pull),
      MathUtils.lerp(basePhi, 0.86, pull),
      theta + pointerX * 0.12 * (1 - pull * 0.7) + pull * 0.4
    );
    desiredLook.current.set(0, MathUtils.lerp(0, 6, pull), 0);
    return desired.current.setFromSpherical(spherical.current);
  };

  useEffect(() => {
    const element = gl.domElement;
    const state = orbit.current;

    const handleDown = (event: PointerEvent) => {
      state.dragging = true;
      state.lastX = event.clientX;
      state.lastY = event.clientY;
    };
    const handleMove = (event: PointerEvent) => {
      if (!state.dragging) return;
      const dx = event.clientX - state.lastX;
      const dy = event.clientY - state.lastY;
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      state.velocity = -dx * 0.005;
      state.theta += state.velocity;
      if (event.pointerType === "mouse") {
        state.phi = MathUtils.clamp(state.phi - dy * 0.004, 0.5, 1.48);
      }
    };
    const handleUp = () => {
      state.dragging = false;
    };

    const handleWheel = (event: WheelEvent) => {
      if (phaseRef.current !== "orbit") return;
      if (window.scrollY > 8) return;
      if (Math.abs(event.deltaY) < 0.4) return;

      // Wheel forward (deltaY < 0) zooms in; if a planet is hovered, lock onto it.
      // Wheel back zooms out; once fully out, further wheel-back starts the voyage.
      const zoomIn = event.deltaY < 0;
      const hoveredId = hoveredRef.current;
      const locked = Boolean(approachId.current);
      // Planet approach: crawl early, then rush the last stretch.
      const pace = locked
        ? inspect.current < 0.58
          ? 0.00135
          : 0.0046
        : 0.0028;
      const step = Math.abs(event.deltaY) * pace;

      if (zoomIn && inspect.current < 1) {
        event.preventDefault();
        event.stopPropagation();
        if (
          !approachId.current &&
          hoveredId &&
          hoveredId !== "sun" &&
          system.registry.has(hoveredId)
        ) {
          approachId.current = hoveredId;
          landingArmed.current = true;
        }
        inspect.current = Math.min(1, inspect.current + step);
        return;
      }

      if (!zoomIn && inspect.current > 0) {
        event.preventDefault();
        event.stopPropagation();
        inspect.current = Math.max(0, inspect.current - step);
        if (inspect.current <= 0.001) {
          inspect.current = 0;
          approachId.current = null;
          landingArmed.current = false;
        }
      }
    };

    element.addEventListener("pointerdown", handleDown);
    // Capture so Lenis doesn't swallow the zoom before we can use it.
    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      element.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("wheel", handleWheel, true);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [gl]);

  useEffect(() => {
    if (phase !== "diving" || !selected) return;
    const target = system.registry.get(selected);
    if (!target) return;

    camera.near = 0.02;
    camera.far = 800;
    camera.updateProjectionMatrix();

    const startPosition = camera.position.clone();
    const startLook = lookAt.current.clone();
    const startFov = camera.fov;
    const live = new Vector3();
    const startDir = new Vector3();
    const approach = new Vector3();
    const proxy = { k: 0 };
    let entered = false;

    target.getWorldPosition(live);
    const startDistance = Math.max(startPosition.distanceTo(live), 1);
    startDir.copy(startPosition).sub(live).normalize();

    const isOcean = selected === "abyss";
    // Selected planets are scaled up by the hover state, so stop just above that surface.
    const endDistance = selectedRadius * HOVER_SCALE * 1.04;
    const ratio = endDistance / startDistance;
    const diveDuration = isOcean ? OCEAN_DIVE_SECONDS : 2.6;

    const tween = gsap.to(proxy, {
      k: 1,
      duration: diveDuration,
      ease: "power1.inOut",
      onUpdate: () => {
        const k = proxy.k;
        target.getWorldPosition(live);
        // Distance shrinks geometrically, so the planet grows at a steady rate instead of popping.
        const distance = startDistance * Math.pow(ratio, k);
        approach.copy(startDir);
        approach.y += (isOcean ? 0.35 : 0.1) * k;
        approach.normalize();
        camera.position.copy(live).addScaledVector(approach, distance);
        lookAt.current.lerpVectors(startLook, live, MathUtils.smootherstep(k, 0, 0.55));
        camera.lookAt(lookAt.current);
        camera.fov = MathUtils.lerp(startFov, isOcean ? 110 : 92, Math.pow(k, 2.2));
        camera.updateProjectionMatrix();

        // Wait until the planet has fully covered the view.
        if (!entered && proxy.k > 0.985) {
          entered = true;
          onDiveComplete();
        }
      },
      onComplete: () => {
        if (!entered) {
          entered = true;
          onDiveComplete();
        }
      },
    });

    return () => {
      tween.kill();
    };
  }, [phase, selected, selectedRadius, camera, system, onDiveComplete]);

  useEffect(() => {
    if (phase !== "returning") return;

    const startPosition = camera.position.clone();
    const startLook = lookAt.current.clone();
    const startFov = camera.fov;
    const proxy = { k: 0 };

    const tween = gsap.to(proxy, {
      k: 1,
      duration: 2,
      delay: 0.2,
      ease: "power2.inOut",
      onUpdate: () => {
        const k = proxy.k;
        const home = computeHome(0, 0);
        // Pull out geometrically so the planet shrinks away evenly rather than snapping off.
        const pull = (Math.pow(RETURN_SPREAD, k) - 1) / (RETURN_SPREAD - 1);
        camera.position.lerpVectors(startPosition, home, pull);
        lookAt.current.lerpVectors(startLook, desiredLook.current, MathUtils.smootherstep(k, 0.1, 0.9));
        camera.lookAt(lookAt.current);
        camera.fov = MathUtils.lerp(startFov, HOME_FOV, k);
        camera.updateProjectionMatrix();
      },
      onComplete: onReturnComplete,
    });

    return () => {
      tween.kill();
    };
    // computeHome reads refs only; re-running on its identity would restart the tween.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, camera, onReturnComplete]);

  useFrame((state, rawDelta) => {
    if (phase !== "orbit") return;
    const delta = Math.min(rawDelta, MAX_FRAME_DELTA);

    const orbitState = orbit.current;
    if (!orbitState.dragging) {
      orbitState.velocity *= Math.exp(-delta * 3);
      orbitState.theta += orbitState.velocity + delta * 0.035;
    }

    const home = computeHome(state.pointer.x, state.pointer.y);
    const approaching = Boolean(approachId.current) && inspect.current > 0.02;
    const rush = approaching ? approachEase(inspect.current) : 0;
    const follow = intro.current ? 1.4 : approaching ? MathUtils.lerp(1.6, 9.5, rush) : 2.5;
    const ease = 1 - Math.exp(-delta * follow);
    camera.position.lerp(home, ease);
    lookAt.current.lerp(desiredLook.current, ease);
    camera.lookAt(lookAt.current);

    const scrollSpeed = Math.abs(system.scroll.current - lastScroll.current) / Math.max(delta, 1e-3);
    lastScroll.current = system.scroll.current;
    if (system.scroll.current > 0.04) {
      inspect.current += (0 - inspect.current) * (1 - Math.exp(-delta * 6));
      if (inspect.current < 0.02) {
        inspect.current = 0;
        approachId.current = null;
        landingArmed.current = false;
      }
    }

    // Finish the approach by landing on the locked planet.
    if (landingArmed.current && approachId.current && inspect.current >= 0.985) {
      const id = approachId.current;
      landingArmed.current = false;
      approachId.current = null;
      inspect.current = 0;
      onSelectRef.current(id);
      return;
    }

    const warpTarget = Math.min(scrollSpeed * 7, MAX_WARP_FOV);
    warp.current += (warpTarget - warp.current) * (1 - Math.exp(-delta * 4));
    camera.fov = HOME_FOV + warp.current * (1 - zoom.current * 0.65);

    const distance = camera.position.length();
    camera.near = Math.max(0.15, distance / 600);
    camera.far = Math.max(900, distance * 14);
    camera.updateProjectionMatrix();

    if (intro.current && camera.position.distanceTo(home) < 1.5) {
      intro.current = false;
    }
  });

  return null;
};

export default CameraRig;
