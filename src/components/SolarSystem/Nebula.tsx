import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { BackSide } from "three";
import { nebulaFragment, nebulaVertex } from "./shaders";

const Nebula = () => {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh raycast={() => null}>
      <sphereGeometry args={[220, 48, 48]} />
      <shaderMaterial
        vertexShader={nebulaVertex}
        fragmentShader={nebulaFragment}
        uniforms={uniforms}
        side={BackSide}
        depthWrite={false}
      />
    </mesh>
  );
};

export default Nebula;
