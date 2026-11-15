import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, Spherical, Vector3, type PerspectiveCamera } from "three";
import gsap from "gsap";
import type { Phase, SystemRefs } from "./system";

const HOME_FOV = 45;
const DIVE_FOV = 70;
const FLIGHT_DISTANCE = 1.6;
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

  const homeRadius = size.width < size.height ? 34 : size.width < 1100 ? 23 : 18.5;

  const computeHome = (pointerX: number, pointerY: number) => {
    const { theta, phi } = orbit.current;
    const scroll = Math.max(system.scroll.current, 0);
    const flight = MathUtils.smootherstep(scroll, 0, FLIGHT_DISTANCE);
    const drift = Math.max(0, scroll - FLIGHT_DISTANCE);

    spherical.current.set(
      Math.min(homeRadius * (1 + flight * 3.2 + drift * 0.5), 150),
      MathUtils.lerp(MathUtils.clamp(phi - pointerY * 0.08, 0.5, 1.48), 0.42, flight),
      theta + pointerX * 0.12 + flight * 0.9 + drift * 0.3
    );
    desiredLook.current.set(0, -flight * homeRadius * 0.6, 0);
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

    const startPosition = camera.position.clone();
    const startLook = lookAt.current.clone();
    const startFov = camera.fov;
    const live = new Vector3();
    const end = new Vector3();
    const approach = new Vector3();
    const proxy = { k: 0 };
    let entered = false;

    const tween = gsap.to(proxy, {
      k: 1,
      duration: 2.1,
      ease: "power3.inOut",
      onUpdate: () => {
        target.getWorldPosition(live);
        approach.copy(startPosition).sub(live).normalize();
        approach.y += 0.15;
        approach.normalize();
        end.copy(live).addScaledVector(approach, selectedRadius * 1.55);

        camera.position.lerpVectors(startPosition, end, proxy.k);
        lookAt.current.lerpVectors(startLook, live, Math.min(1, proxy.k * 1.8));
        camera.lookAt(lookAt.current);
        camera.fov = MathUtils.lerp(startFov, DIVE_FOV, Math.pow(proxy.k, 3));
        camera.updateProjectionMatrix();

        if (!entered && proxy.k > 0.86) {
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
    camera.fov = HOME_FOV + warp.current;
    camera.updateProjectionMatrix();

    if (intro.current && camera.position.distanceTo(home) < 1) {
      intro.current = false;
    }
  });

  return null;
};

export default CameraRig;
