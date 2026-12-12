"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Stars } from "@react-three/drei";
import { useMotionPreferences } from "@/components/motion-preferences";
import { MathUtils, type Group, type Mesh } from "three";

function Core({ reduced }: { reduced: boolean }) {
  const core = useRef<Mesh>(null);
  const ringA = useRef<Group>(null);
  const ringB = useRef<Group>(null);

  useFrame((state, delta) => {
    if (reduced) return;
    const t = Math.min(delta, 0.04);
    if (core.current) {
      core.current.rotation.x += t * 0.12;
      core.current.rotation.y += t * 0.18;
    }
    if (ringA.current) {
      ringA.current.rotation.z += t * 0.12;
      ringA.current.rotation.x = MathUtils.damp(ringA.current.rotation.x, state.pointer.y * 0.12, 3, t);
    }
    if (ringB.current) {
      ringB.current.rotation.y -= t * 0.1;
      ringB.current.rotation.z = MathUtils.damp(ringB.current.rotation.z, state.pointer.x * 0.1, 3, t);
    }
  });

  return (
    <group>
      <Float speed={reduced ? 0 : 1.1} rotationIntensity={reduced ? 0 : 0.12} floatIntensity={reduced ? 0 : 0.18}>
        <mesh ref={core} scale={1.08}>
          <icosahedronGeometry args={[1, 5]} />
          <MeshDistortMaterial color="#c9ff4a" roughness={0.22} metalness={0.55} distort={reduced ? 0 : 0.24} speed={reduced ? 0 : 1.2} />
        </mesh>
      </Float>
      <group ref={ringA} rotation={[1.12, 0.2, -0.28]}>
        <mesh>
          <torusGeometry args={[1.48, 0.012, 12, 180]} />
          <meshBasicMaterial color="#c9ff4a" transparent opacity={0.82} />
        </mesh>
        <mesh position={[1.48, 0, 0]}>
          <sphereGeometry args={[0.055, 20, 20]} />
          <meshBasicMaterial color="#f5f2e9" />
        </mesh>
      </group>
      <group ref={ringB} rotation={[0.18, 1.05, 0.58]}>
        <mesh>
          <torusGeometry args={[1.72, 0.008, 10, 180]} />
          <meshBasicMaterial color="#7e9cff" transparent opacity={0.75} />
        </mesh>
        <mesh position={[-1.72, 0, 0]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#ff795f" />
        </mesh>
      </group>
      <mesh position={[0, 0, -1.7]} scale={1.55}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial color="#10131b" wireframe transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

export default function ImmersiveScene() {
  const { reduced } = useMotionPreferences();
  return (
    <div className="immersive-scene" aria-hidden="true">
      <Canvas fallback={<div className="scene-fallback"><span /></div>} camera={{ position: [0, 0, 5.4], fov: 36 }} dpr={[1, 1.35]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.2} />
        <pointLight position={[4, 3, 4]} intensity={24} color="#d7ff7c" />
        <pointLight position={[-4, -2, 2]} intensity={16} color="#718dff" />
        <Stars radius={36} depth={18} count={520} factor={1.4} saturation={0} fade speed={reduced ? 0 : 0.2} />
        <Core reduced={reduced} />
      </Canvas>
    </div>
  );
}
