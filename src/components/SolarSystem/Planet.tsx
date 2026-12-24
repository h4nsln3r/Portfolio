import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import {
  AdditiveBlending,
  BackSide,
  Color,
  DoubleSide,
  type Group,
  type Mesh,
  type MeshBasicMaterial,
} from "three";
import type { Line2 } from "three-stdlib";
import type { Planet as PlanetData } from "./bodies";
import { HOVER_SCALE, type BodyHandlers, type SystemRefs } from "./system";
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
const ORBIT_TICKS = 36;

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
  const orbitHalo = useRef<Line2>(null);
  const orbitGlow = useRef<Line2>(null);
  const orbitCore = useRef<Line2>(null);
  const orbitTicks = useRef<Line2>(null);
  const beacon = useRef<Mesh>(null);
  const hoverAmount = useRef(0);
  const orbitReveal = useRef(0);
  const orbitPeak = useRef(0.22);
  const orbitWidth = useRef(1.35);
  const beaconAngle = useRef(planet.phase);

  const compact = useThree((state) => state.size.width < 900);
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

  // Short radial ticks along the orbit — ranging marks / HUD vibe.
  const tickPoints = useMemo(() => {
    const pts: [number, number, number][] = [];
    const r = planet.orbitRadius;
    for (let i = 0; i < ORBIT_TICKS; i++) {
      const angle = (i / ORBIT_TICKS) * Math.PI * 2;
      const major = i % 3 === 0;
      const inner = r - (major ? 0.14 : 0.07);
      const outer = r + (major ? 0.14 : 0.07);
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      pts.push([c * inner, 0, s * inner], [c * outer, 0, s * outer]);
    }
    return pts;
  }, [planet.orbitRadius]);

  useEffect(() => {
    const node = anchor.current;
    if (!node) return;
    system.registry.set(planet.id, node);
    return () => {
      system.registry.delete(planet.id);
    };
  }, [planet.id, system]);

  useFrame((state, rawDelta) => {
    if (!anchor.current || !body.current) return;
    const delta = Math.min(rawDelta, 1 / 20);

    const angle = planet.phase + system.clock.current * planet.speed;
    anchor.current.position.set(
      Math.cos(angle) * planet.orbitRadius,
      Math.sin(angle * 2) * 0.12,
      Math.sin(angle) * planet.orbitRadius
    );

    body.current.rotation.y += delta * (0.15 + planet.speed * 0.4);

    const target = isHovered || isSelected ? 1 : 0;
    hoverAmount.current += (target - hoverAmount.current) * (1 - Math.exp(-delta * 8));
    const scale = 1 + hoverAmount.current * (HOVER_SCALE - 1);
    anchor.current.scale.setScalar(scale);

    if (showOrbit) {
      orbitPeak.current = sunHovered ? 0.06 : 0.24;
      orbitWidth.current = sunHovered ? 1.05 : 1.65;
    }
    const orbitTarget = showOrbit ? 1 : 0;
    const orbitRate = showOrbit ? 4.2 : 5.5;
    orbitReveal.current +=
      (orbitTarget - orbitReveal.current) * (1 - Math.exp(-delta * orbitRate));

    const reveal = orbitReveal.current;
    const visible = reveal > 0.01;
    const detail = !sunHovered && (isHovered || isSelected);

    if (orbitHalo.current) {
      const mat = orbitHalo.current.material;
      mat.transparent = true;
      mat.opacity = reveal * orbitPeak.current * 0.28;
      mat.linewidth = 6.5 + orbitWidth.current * 1.4 * reveal;
      orbitHalo.current.visible = visible;
    }

    if (orbitGlow.current) {
      const mat = orbitGlow.current.material;
      mat.transparent = true;
      mat.opacity = reveal * orbitPeak.current * 0.5;
      mat.linewidth = 2.8 + orbitWidth.current * reveal;
      orbitGlow.current.visible = visible;
    }

    if (orbitCore.current) {
      const mat = orbitCore.current.material;
      mat.transparent = true;
      mat.opacity = reveal * orbitPeak.current * (detail ? 0.95 : 0.7);
      mat.linewidth = 0.65 + orbitWidth.current * 0.5 * reveal;
      mat.dashOffset -= delta * (sunHovered ? 0.18 : 0.55);
      orbitCore.current.visible = visible;
    }

    if (orbitTicks.current) {
      const mat = orbitTicks.current.material;
      const tickReveal = detail ? reveal : reveal * 0.35;
      mat.transparent = true;
      mat.opacity = tickReveal * orbitPeak.current * 0.7;
      mat.linewidth = 1.1;
      orbitTicks.current.visible = tickReveal > 0.02;
    }

    if (beacon.current) {
      const pulse = 0.7 + Math.sin(state.clock.elapsedTime * 5.5) * 0.3;
      beaconAngle.current += delta * (detail ? 1.15 : 0.55);
      const ba = beaconAngle.current;
      beacon.current.position.set(
        Math.cos(ba) * planet.orbitRadius,
        0,
        Math.sin(ba) * planet.orbitRadius
      );
      beacon.current.scale.setScalar(reveal * pulse * (detail ? 1 : 0.65));
      const mat = beacon.current.material as MeshBasicMaterial;
      mat.opacity = reveal * 0.85 * pulse;
      beacon.current.visible = visible;
    }

    uniforms.uTime.value = state.clock.elapsedTime * (compact ? 0.45 : 1);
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
        ref={orbitHalo}
        points={orbitPoints}
        color={planet.glow}
        lineWidth={7}
        transparent
        opacity={0}
        depthWrite={false}
        toneMapped={false}
        frustumCulled={false}
        blending={AdditiveBlending}
      />
      <Line
        ref={orbitGlow}
        points={orbitPoints}
        color={planet.glow}
        lineWidth={3.2}
        transparent
        opacity={0}
        depthWrite={false}
        toneMapped={false}
        frustumCulled={false}
        blending={AdditiveBlending}
      />
      <Line
        ref={orbitCore}
        points={orbitPoints}
        color="#eafcff"
        lineWidth={1}
        transparent
        opacity={0}
        depthWrite={false}
        toneMapped={false}
        frustumCulled={false}
        blending={AdditiveBlending}
        dashed
        dashSize={0.42}
        gapSize={0.28}
      />
      <Line
        ref={orbitTicks}
        points={tickPoints}
        color={planet.glow}
        lineWidth={1.1}
        transparent
        opacity={0}
        depthWrite={false}
        toneMapped={false}
        frustumCulled={false}
        blending={AdditiveBlending}
        segments
      />
      <mesh ref={beacon} raycast={() => null} visible={false}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial
          color="#f4ffff"
          transparent
          opacity={0}
          depthWrite={false}
          toneMapped={false}
          blending={AdditiveBlending}
        />
      </mesh>

      <group ref={anchor}>
        <mesh ref={body}>
          <sphereGeometry args={[planet.size, compact ? 48 : 96, compact ? 48 : 96]} />
          <shaderMaterial
            vertexShader={sphereVertex}
            fragmentShader={fragmentShader}
            uniforms={uniforms}
            toneMapped={planet.surface !== "ocean"}
          />
        </mesh>

        <mesh scale={1.28}>
          <sphereGeometry args={[planet.size, compact ? 32 : 64, compact ? 32 : 64]} />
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
