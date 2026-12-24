import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { UnsignedByteType, type Group } from "three";
import { Sparkles, Stars } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { planets } from "./bodies";
import type { BodyHandlers, Phase, SystemRefs } from "./system";
import Sun from "./Sun";
import Planet from "./Planet";
import AsteroidBelt from "./AsteroidBelt";
import Nebula from "./Nebula";
import ShootingStars from "./ShootingStars";
import CameraRig from "./CameraRig";
import DistantSystems from "./DistantSystems";

const SKY_FOLLOW = 0.85;

type SceneProps = BodyHandlers & {
  phase: Phase;
  system: SystemRefs;
  onDiveComplete: () => void;
  onReturnComplete: () => void;
};

const Scene = ({
  phase,
  system,
  hovered,
  selected,
  onHover,
  onSelect,
  onDiveComplete,
  onReturnComplete,
}: SceneProps) => {
  const selectedRadius = planets.find((planet) => planet.id === selected)?.size ?? 1;
  const compact = useThree((state) => state.size.width < 900);

  const sky = useRef<Group>(null);

  useFrame((state, rawDelta) => {
    // The loop pauses while a planet page is open; don't let the resume frame jump the orbits.
    const delta = Math.min(rawDelta, 1 / 20);
    sky.current?.position.copy(state.camera.position).multiplyScalar(SKY_FOLLOW);

    const target = phase === "orbit" ? (hovered ? 0.12 : 1) : 0;
    const response = phase === "diving" ? 5 : 2;
    system.timeScale.current +=
      (target - system.timeScale.current) * (1 - Math.exp(-delta * response));
    system.clock.current += delta * system.timeScale.current;
  });

  const handlers = { hovered, selected, onHover, onSelect };

  return (
    <>
      <color attach="background" args={["#000208"]} />
      <ambientLight intensity={0.07} />
      <pointLight position={[0, 0, 0]} intensity={2.2} decay={0} color="#ffd9a8" />

      <group ref={sky}>
        <Nebula />
        <Stars
          radius={90}
          depth={70}
          count={compact ? 1600 : 5200}
          factor={compact ? 2.4 : 3.2}
          saturation={0.04}
          fade
          speed={compact ? 0 : 0.4}
        />
      </group>
      <Sparkles
        count={compact ? 18 : 70}
        scale={[26, 6, 26]}
        size={compact ? 2.4 : 1.7}
        speed={compact ? 0.06 : 0.18}
        opacity={0.22}
        color="#4a9fd4"
      />
      <Sparkles
        count={compact ? 8 : 28}
        scale={[8, 4, 8]}
        size={compact ? 2.8 : 2.2}
        speed={compact ? 0.08 : 0.25}
        opacity={0.28}
        color="#e0a060"
      />
      <ShootingStars />

      <Sun system={system} hovered={hovered} onHover={onHover} />
      {planets.map((planet, index) => (
        <Planet
          key={planet.id}
          planet={planet}
          index={index}
          system={system}
          {...handlers}
        />
      ))}
      <AsteroidBelt
        key={compact ? "inner-compact" : "inner"}
        system={system}
        inner={8.6}
        outer={9.5}
        count={compact ? 320 : 900}
      />
      <AsteroidBelt
        key={compact ? "outer-compact" : "outer"}
        system={system}
        inner={13.0}
        outer={13.8}
        count={compact ? 180 : 480}
      />
      <DistantSystems />

      <CameraRig
        phase={phase}
        hovered={hovered}
        selected={selected}
        selectedRadius={selectedRadius}
        system={system}
        onSelect={onSelect}
        onDiveComplete={onDiveComplete}
        onReturnComplete={onReturnComplete}
      />

      <EffectComposer
        multisampling={compact ? 0 : 8}
        frameBufferType={compact ? UnsignedByteType : undefined}
      >
        <Bloom
          mipmapBlur={!compact}
          luminanceThreshold={compact ? 0.96 : 0.88}
          intensity={compact ? 0.55 : 1.05}
          radius={compact ? 0.35 : 0.7}
        />
        <Vignette offset={0.2} darkness={0.88} />
      </EffectComposer>
    </>
  );
};

export default Scene;
