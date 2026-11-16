import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, DoubleSide, type Group } from "three";

type DistantPlanet = {
  orbit: number;
  size: number;
  color: string;
  speed: number;
  phase: number;
};

type Neighbor = {
  position: [number, number, number];
  scale: number;
  sun: string;
  tilt: number;
  planets: DistantPlanet[];
};

const ignoreRaycast = () => null;

const NEIGHBORS: Neighbor[] = [
  {
    position: [132, 8, -28],
    scale: 0.95,
    sun: "#ffb15a",
    tilt: 0.5,
    planets: [
      { orbit: 2.3, size: 0.22, color: "#f4d7b0", speed: 0.46, phase: 0.4 },
      { orbit: 3.5, size: 0.36, color: "#7ec8ff", speed: 0.3, phase: 1.7 },
      { orbit: 5.0, size: 0.26, color: "#e7b1ff", speed: 0.2, phase: 3.1 },
      { orbit: 6.5, size: 0.18, color: "#d9fff2", speed: 0.13, phase: 4.4 },
    ],
  },
  {
    position: [-118, -10, 64],
    scale: 1.08,
    sun: "#ff7ac6",
    tilt: -0.35,
    planets: [
      { orbit: 2.1, size: 0.2, color: "#ffd0ea", speed: 0.52, phase: 2.2 },
      { orbit: 3.4, size: 0.32, color: "#9ad7ff", speed: 0.28, phase: 0.6 },
      { orbit: 4.8, size: 0.42, color: "#ffe1a8", speed: 0.18, phase: 4.8 },
      { orbit: 6.3, size: 0.16, color: "#ffffff", speed: 0.12, phase: 1.1 },
    ],
  },
  {
    position: [48, 16, 168],
    scale: 0.72,
    sun: "#8af3ff",
    tilt: 0.7,
    planets: [
      { orbit: 2.2, size: 0.24, color: "#d7fbff", speed: 0.4, phase: 1.2 },
      { orbit: 3.7, size: 0.3, color: "#c9b6ff", speed: 0.24, phase: 3.4 },
      { orbit: 5.4, size: 0.2, color: "#fff4d2", speed: 0.15, phase: 5.2 },
    ],
  },
  {
    position: [-78, 12, -156],
    scale: 0.82,
    sun: "#d2b4ff",
    tilt: 0.25,
    planets: [
      { orbit: 2.0, size: 0.18, color: "#efe4ff", speed: 0.55, phase: 0.8 },
      { orbit: 3.2, size: 0.28, color: "#ffb7d5", speed: 0.33, phase: 2.5 },
      { orbit: 4.6, size: 0.34, color: "#9ee7ff", speed: 0.2, phase: 4.0 },
      { orbit: 6.1, size: 0.15, color: "#fff", speed: 0.11, phase: 5.5 },
    ],
  },
  {
    position: [188, -14, 96],
    scale: 0.64,
    sun: "#ffd27a",
    tilt: -0.55,
    planets: [
      { orbit: 2.4, size: 0.22, color: "#fff1cc", speed: 0.42, phase: 2.8 },
      { orbit: 3.8, size: 0.3, color: "#8af3ff", speed: 0.26, phase: 0.3 },
      { orbit: 5.5, size: 0.18, color: "#ffb3c7", speed: 0.16, phase: 4.6 },
    ],
  },
];

const NeighborSystem = ({ spec }: { spec: Neighbor }) => {
  const planets = useRef<Group>(null);

  useFrame(({ clock }) => {
    const group = planets.current;
    if (!group) return;
    const time = clock.elapsedTime;
    spec.planets.forEach((planet, index) => {
      const node = group.children[index];
      if (!node) return;
      const angle = time * planet.speed + planet.phase;
      node.position.set(Math.cos(angle) * planet.orbit, 0, Math.sin(angle) * planet.orbit);
    });
  });

  return (
    <group position={spec.position} scale={spec.scale} rotation={[spec.tilt, 0.4, 0]}>
      <mesh raycast={ignoreRaycast}>
        <sphereGeometry args={[1.15, 20, 20]} />
        <meshBasicMaterial color={spec.sun} toneMapped={false} />
      </mesh>
      <mesh raycast={ignoreRaycast}>
        <sphereGeometry args={[2.7, 18, 18]} />
        <meshBasicMaterial
          color={spec.sun}
          transparent
          opacity={0.2}
          blending={AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      {spec.planets.map((planet) => (
        <mesh key={planet.orbit} rotation={[-Math.PI / 2, 0, 0]} raycast={ignoreRaycast}>
          <ringGeometry args={[planet.orbit - 0.018, planet.orbit + 0.018, 72]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.2}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
      <group ref={planets}>
        {spec.planets.map((planet) => (
          <mesh key={planet.orbit} raycast={ignoreRaycast}>
            <sphereGeometry args={[planet.size, 12, 12]} />
            <meshBasicMaterial color={planet.color} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const DistantSystems = () => (
  <group>
    {NEIGHBORS.map((spec) => (
      <NeighborSystem key={spec.sun + spec.position.join(",")} spec={spec} />
    ))}
  </group>
);

export default DistantSystems;
