import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Sparkles, Stars } from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { planets } from "./bodies";
import type { BodyHandlers, Phase, SystemRefs } from "./system";
import Sun, { SUN_RADIUS } from "./Sun";
import Planet from "./Planet";
import AsteroidBelt from "./AsteroidBelt";
import Nebula from "./Nebula";
import ShootingStars from "./ShootingStars";
import CameraRig from "./CameraRig";

const SKY_FOLLOW = 0.85;

type SceneProps = BodyHandlers & {
  phase: Phase;
  showLabels: boolean;
  system: SystemRefs;
  onDiveComplete: () => void;
  onReturnComplete: () => void;
};

const Scene = ({
  phase,
  showLabels,
  system,
  hovered,
  selected,
  onHover,
  onSelect,
  onDiveComplete,
  onReturnComplete,
}: SceneProps) => {
  const selectedRadius =
    selected === "sun" ? SUN_RADIUS : planets.find((p) => p.id === selected)?.size ?? 1;

  const sky = useRef<Group>(null);

  useFrame((state, delta) => {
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
      <color attach="background" args={["#03020a"]} />
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 0]} intensity={4} decay={0} color="#ffd9a8" />

      <group ref={sky}>
        <Nebula />
        <Stars radius={90} depth={70} count={7000} factor={4.5} saturation={0.4} fade speed={0.6} />
      </group>
      <Sparkles count={120} scale={[26, 6, 26]} size={2.2} speed={0.25} opacity={0.5} color="#8af3ff" />
      <Sparkles count={60} scale={[8, 4, 8]} size={3} speed={0.4} opacity={0.6} color="#ffb347" />
      <ShootingStars />

      <Sun system={system} showLabels={showLabels} {...handlers} />
      {planets.map((planet, index) => (
        <Planet
          key={planet.id}
          planet={planet}
          index={index}
          system={system}
          showLabels={showLabels}
          {...handlers}
        />
      ))}
      <AsteroidBelt system={system} inner={8.6} outer={9.4} />

      <CameraRig
        phase={phase}
        selected={selected}
        selectedRadius={selectedRadius}
        system={system}
        onDiveComplete={onDiveComplete}
        onReturnComplete={onReturnComplete}
      />

      <EffectComposer>
        <Bloom mipmapBlur luminanceThreshold={0.85} intensity={1.15} radius={0.75} />
        <Vignette offset={0.25} darkness={0.75} />
      </EffectComposer>
    </>
  );
};

export default Scene;
