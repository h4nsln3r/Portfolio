import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import {
  AdditiveBlending,
  BackSide,
  Color,
  DoubleSide,
  type Group,
  type Mesh,
} from "three";
import type { Line2 } from "three-stdlib";
import type { Planet as PlanetData } from "./bodies";
import type { BodyHandlers, SystemRefs } from "./system";
import {
  atmosphereFragment,
  alpineFragment,
  oceanFragment,
  planetFragment,
  ringFragment,
  sphereVertex,
} from "./shaders";

type PlanetProps = BodyHandlers & {
  planet: PlanetData;
  system: SystemRefs;
  index: number;
};

const ORBIT_SEGMENTS = 192;

const Planet = ({
  planet,
  system,
  index,
  hovered,
  selected,
  onHover,
  onSelect,
}: PlanetProps) => {
  const anchor = useRef<Group>(null);
  const body = useRef<Mesh>(null);
  const moon = useRef<Group>(null);
  const orbitLine = useRef<Line2>(null);
  const hoverAmount = useRef(0);
  const orbitReveal = useRef(0);
  const orbitPeak = useRef(0.85);
  const orbitWidth = useRef(1.6);

  const isHovered = hovered === planet.id;
  const isSelected = selected === planet.id;
  const sunHovered = hovered === "sun";
  const showOrbit = isHovered || isSelected || sunHovered;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uGas: { value: planet.surface === "gas" ? 1 : 0 },
      uSeed: { value: index * 1.7 + 0.3 },
      uColorA: { value: new Color(planet.colors[0]) },
      uColorB: { value: new Color(planet.colors[1]) },
      uColorC: { value: new Color(planet.colors[2]) },
      uGlow: { value: new Color(planet.glow) },
    }),
    [planet, index]
  );

  const atmosphereUniforms = useMemo(
    () => ({
      uGlow: { value: new Color(planet.glow) },
      uIntensity: { value: planet.surface === "ocean" ? 1.1 : 0.55 },
    }),
    [planet]
  );

  const fragmentShader =
    planet.surface === "ocean"
      ? oceanFragment
      : planet.surface === "alpine"
        ? alpineFragment
        : planetFragment;

  const ringUniforms = useMemo(
    () => ({
      uColorA: { value: new Color(planet.colors[2]) },
      uColorB: { value: new Color(planet.colors[0]) },
      uInner: { value: planet.size * 1.4 },
      uOuter: { value: planet.size * 2.15 },
    }),
    [planet]
  );

  const orbitPoints = useMemo(
    () =>
      Array.from({ length: ORBIT_SEGMENTS + 1 }, (_, i) => {
        const angle = (i / ORBIT_SEGMENTS) * Math.PI * 2;
        return [
          Math.cos(angle) * planet.orbitRadius,
          0,
          Math.sin(angle) * planet.orbitRadius,
        ] as [number, number, number];
      }),
    [planet.orbitRadius]
  );

  useEffect(() => {
    const node = anchor.current;
    if (!node) return;
    system.registry.set(planet.id, node);
    return () => {
      system.registry.delete(planet.id);
    };
  }, [planet.id, system]);

  useFrame((state, delta) => {
    if (!anchor.current || !body.current) return;

    const angle = planet.phase + system.clock.current * planet.speed;
    anchor.current.position.set(
      Math.cos(angle) * planet.orbitRadius,
      Math.sin(angle * 2) * 0.12,
      Math.sin(angle) * planet.orbitRadius
    );

    body.current.rotation.y += delta * (0.15 + planet.speed * 0.4);

    const target = isHovered || isSelected ? 1 : 0;
    hoverAmount.current += (target - hoverAmount.current) * (1 - Math.exp(-delta * 8));
    const scale = 1 + hoverAmount.current * 0.18;
    anchor.current.scale.setScalar(scale);

    if (showOrbit) {
      orbitPeak.current = sunHovered ? 0.5 : 0.85;
      orbitWidth.current = sunHovered ? 1.6 : 2.5;
    }
    const orbitTarget = showOrbit ? 1 : 0;
    const orbitRate = showOrbit ? 4.2 : 5.5;
    orbitReveal.current +=
      (orbitTarget - orbitReveal.current) * (1 - Math.exp(-delta * orbitRate));

    if (orbitLine.current) {
      const mat = orbitLine.current.material;
      mat.transparent = true;
      mat.opacity = orbitReveal.current * orbitPeak.current;
      mat.linewidth = 1 + (orbitWidth.current - 1) * orbitReveal.current;
      mat.needsUpdate = true;
      orbitLine.current.visible = orbitReveal.current > 0.01;
    }

    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uHover.value = hoverAmount.current;
    const baseGlow = planet.surface === "ocean" ? 1.1 : 0.55;
    atmosphereUniforms.uIntensity.value = baseGlow + hoverAmount.current * 0.9;

    if (moon.current) {
      moon.current.rotation.y = state.clock.elapsedTime * 0.8;
    }
  });

  const handleOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    onHover(planet.id);
  };

  const handleMove = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    if (hovered !== planet.id) onHover(planet.id);
  };

  const handleOut = () => {
    if (hovered === planet.id) onHover(null);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > 6) return;
    onSelect(planet.id);
  };

  return (
    <group rotation={[planet.tilt, 0, planet.tilt * 0.5]}>
      <Line
        ref={orbitLine}
        points={orbitPoints}
        color={planet.glow}
        lineWidth={1.6}
        transparent
        opacity={0}
        depthWrite={false}
        toneMapped={false}
        frustumCulled={false}
      />

      <group ref={anchor}>
        <mesh ref={body}>
          <sphereGeometry args={[planet.size, 96, 96]} />
          <shaderMaterial
            vertexShader={sphereVertex}
            fragmentShader={fragmentShader}
            uniforms={uniforms}
            toneMapped={planet.surface !== "ocean"}
          />
        </mesh>

        <mesh scale={1.28}>
          <sphereGeometry args={[planet.size, 64, 64]} />
          <shaderMaterial
            vertexShader={sphereVertex}
            fragmentShader={atmosphereFragment}
            uniforms={atmosphereUniforms}
            side={BackSide}
            blending={AdditiveBlending}
            transparent
            depthWrite={false}
          />
        </mesh>

        <mesh
          onPointerOver={handleOver}
          onPointerMove={handleMove}
          onPointerOut={handleOut}
          onClick={handleClick}
        >
          <sphereGeometry args={[Math.max(planet.size * 1.8, 0.8), 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {planet.rings && (
          <mesh rotation={[-Math.PI / 2.4, 0.2, 0]}>
            <ringGeometry args={[planet.size * 1.4, planet.size * 2.15, 128]} />
            <shaderMaterial
              vertexShader={sphereVertex}
              fragmentShader={ringFragment}
              uniforms={ringUniforms}
              side={DoubleSide}
              transparent
              depthWrite={false}
            />
          </mesh>
        )}

        {planet.moon && (
          <group ref={moon} rotation={[0.35, 0, 0]}>
            <mesh position={[planet.size * 1.7, 0, 0]}>
              <sphereGeometry args={[planet.size * 0.2, 32, 32]} />
              <meshStandardMaterial color="#d5e3ee" roughness={0.85} />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
};

export default Planet;
