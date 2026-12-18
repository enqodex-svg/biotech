"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { Group } from "three";

function Cell() {
  const ref = useRef<Group>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i += 1) {
      const r = 1.8 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[1.35, 64, 32]} />
        <meshStandardMaterial color="#173d31" transparent opacity={0.56} roughness={0.22} metalness={0.08} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.58, 32, 18]} />
        <meshStandardMaterial color="#d8bd8f" roughness={0.35} />
      </mesh>
      <mesh position={[0.75, 0.35, 0]}>
        <sphereGeometry args={[0.24, 24, 14]} />
        <meshStandardMaterial color="#8fd6b4" roughness={0.4} />
      </mesh>
      <mesh position={[-0.72, -0.28, 0.25]}>
        <sphereGeometry args={[0.18, 20, 12]} />
        <meshStandardMaterial color="#e58b7c" roughness={0.45} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#8fd6b4" size={0.045} sizeAttenuation />
      </points>
    </group>
  );
}

export function CellScene() {
  return (
    <div className="h-[28rem] w-full">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[2, 3, 2]} intensity={1.5} />
        <pointLight position={[-2, -1, 1]} intensity={18} color="#e58b7c" />
        <Cell />
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
}