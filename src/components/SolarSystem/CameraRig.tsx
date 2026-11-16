import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, Spherical, Vector3, type PerspectiveCamera } from "three";
import gsap from "gsap";
import type { Phase, SystemRefs } from "./system";
import { VOYAGE_SCROLL } from "./voyage";

const HOME_FOV = 45;
const FAR_RADIUS = 420;
const MAX_WARP_FOV = 16;

type CameraRigProps = {
  phase: Phase;
  selected: string | null;
  selectedRadius: number;
  system: SystemRefs;
  onDiveComplete: () => void;
  onReturnComplete: () => void;
};

const CameraRig = ({
  phase,
  selected,
  selectedRadius,
  system,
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
  const intro = useRef(true);
  const lastScroll = useRef(0);
  const warp = useRef(0);
  const zoom = useRef(0);

  const homeRadius = size.width < size.height ? 38 : size.width < 1100 ? 26 : 21;

  const computeHome = (pointerX: number, pointerY: number) => {
    const { theta, phi } = orbit.current;
    const scroll = Math.max(system.scroll.current, 0);
    const pull = MathUtils.smootherstep(MathUtils.clamp(scroll / VOYAGE_SCROLL, 0, 1), 0, 1);
    zoom.current = pull;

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

    element.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      element.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [gl]);

  useEffect(() => {
    if (phase !== "diving" || !selected) return;
    const target = system.registry.get(selected);
    if (!target) return;

    camera.near = 0.05;
    camera.far = 800;
    camera.updateProjectionMatrix();

    const startPosition = camera.position.clone();
    const startLook = lookAt.current.clone();
    const startFov = camera.fov;
    const live = new Vector3();
    const end = new Vector3();
    const approach = new Vector3();
    const proxy = { k: 0 };
    let entered = false;

    const isOcean = selected === "abyss";
    // End inside the planet so its surface fills the entire frame before the overlay.
    const approachDistance = selectedRadius * (isOcean ? -0.45 : -0.25);
    const diveDuration = isOcean ? 3.6 : 3.0;

    const tween = gsap.to(proxy, {
      k: 1,
      duration: diveDuration,
      // Start moving immediately, then accelerate into the planet.
      ease: "power2.inOut",
      onUpdate: () => {
        target.getWorldPosition(live);
        approach.copy(startPosition).sub(live).normalize();
        approach.y += isOcean ? 0.35 : 0.1;
        approach.normalize();
        end.copy(live).addScaledVector(approach, approachDistance);

        // Mild ease-in on the last stretch so the planet still fills the screen.
        const plunge = proxy.k < 0.7 ? proxy.k : 0.7 + Math.pow((proxy.k - 0.7) / 0.3, 1.35) * 0.3;
        camera.position.lerpVectors(startPosition, end, plunge);
        lookAt.current.lerpVectors(startLook, live, Math.min(1, proxy.k * 1.5));
        camera.lookAt(lookAt.current);
        camera.fov = MathUtils.lerp(
          startFov,
          isOcean ? 110 : 92,
          Math.pow(proxy.k, 1.6)
        );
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
      duration: 1.8,
      delay: 0.25,
      ease: "power3.inOut",
      onUpdate: () => {
        const home = computeHome(0, 0);
        camera.position.lerpVectors(startPosition, home, proxy.k);
        lookAt.current.lerpVectors(startLook, desiredLook.current, proxy.k);
        camera.lookAt(lookAt.current);
        camera.fov = MathUtils.lerp(startFov, HOME_FOV, proxy.k);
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

  useFrame((state, delta) => {
    if (phase !== "orbit") return;

    const orbitState = orbit.current;
    if (!orbitState.dragging) {
      orbitState.velocity *= Math.exp(-delta * 3);
      orbitState.theta += orbitState.velocity + delta * 0.035;
    }

    const home = computeHome(state.pointer.x, state.pointer.y);
    const ease = 1 - Math.exp(-delta * (intro.current ? 0.85 : 2.5));
    camera.position.lerp(home, ease);
    lookAt.current.lerp(desiredLook.current, ease);
    camera.lookAt(lookAt.current);

    const scrollSpeed = Math.abs(system.scroll.current - lastScroll.current) / Math.max(delta, 1e-3);
    lastScroll.current = system.scroll.current;
    const warpTarget = Math.min(scrollSpeed * 7, MAX_WARP_FOV);
    warp.current += (warpTarget - warp.current) * (1 - Math.exp(-delta * 4));
    camera.fov = HOME_FOV + warp.current * (1 - zoom.current * 0.65);

    const distance = camera.position.length();
    camera.near = Math.max(0.15, distance / 600);
    camera.far = Math.max(900, distance * 14);
    camera.updateProjectionMatrix();

    if (intro.current && camera.position.distanceTo(home) < 1) {
      intro.current = false;
    }
  });

  return null;
};

export default CameraRig;
