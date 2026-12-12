"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { ArrowUpRight, X, Move, MousePointer2 } from "lucide-react";

const destinations = [
  { title: "The Atrium", subtitle: "Introduction", target: "top", position: [0, 0, 0] as [number, number, number], color: "#c6b2d8", kind: 0 },
  { title: "Perspective", subtitle: "Point of view", target: "point-of-view", position: [-5, 0, -4] as [number, number, number], color: "#dcb8c5", kind: 1 },
  { title: "The Studio", subtitle: "Selected work", target: "work", position: [5, 0, -4] as [number, number, number], color: "#a9c8b5", kind: 2 },
  { title: "Observatory", subtitle: "Curiosities", target: "curiosity", position: [-5, 0, 4] as [number, number, number], color: "#a9c5d7", kind: 3 },
  { title: "The Process", subtitle: "How I work", target: "method", position: [5, 0, 4] as [number, number, number], color: "#e4c5a8", kind: 4 },
  { title: "The Salon", subtitle: "Contact", target: "contact", position: [0, 0, 7] as [number, number, number], color: "#d3b6c9", kind: 5 },
];

function Destination({ item, onSelect }: { item: typeof destinations[number]; onSelect: (target: string, title: string) => void }) {
  return (
    <group position={item.position}>
      <mesh position={[0, -0.62, 0]} receiveShadow>
        <cylinderGeometry args={[1.65, 1.82, 0.48, 64]} />
        <meshStandardMaterial color="#e7dfeb" roughness={0.92} />
      </mesh>
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[1.62, 1.62, 0.08, 64]} />
        <meshStandardMaterial color={item.color} roughness={0.72} />
      </mesh>
      <Float speed={0.7} rotationIntensity={0.025} floatIntensity={0.12}>
        {item.kind % 2 === 0 ? (
          <group position={[0, 0.75, 0]}>
            <mesh onClick={() => onSelect(item.target, item.title)} castShadow>
              <torusGeometry args={[0.9, 0.055, 16, 96]} />
              <meshStandardMaterial color={item.color} metalness={0.35} roughness={0.28} emissive={item.color} emissiveIntensity={0.12} />
            </mesh>
            <mesh onClick={() => onSelect(item.target, item.title)} rotation={[0.2, 0.3, 0]}>
              <icosahedronGeometry args={[0.54, 1]} />
              <meshPhysicalMaterial color={item.color} roughness={0.26} metalness={0.12} clearcoat={0.8} clearcoatRoughness={0.2} />
            </mesh>
          </group>
        ) : (
          <group position={[0, 0.75, 0]}>
            <mesh onClick={() => onSelect(item.target, item.title)} castShadow>
              <cylinderGeometry args={[0.54, 0.72, 1.55, 48, 1, true]} />
              <meshPhysicalMaterial color={item.color} roughness={0.3} metalness={0.22} side={THREE.DoubleSide} clearcoat={0.65} />
            </mesh>
            <mesh position={[0, 0.82, 0]} onClick={() => onSelect(item.target, item.title)}>
              <torusGeometry args={[0.54, 0.035, 12, 64]} />
              <meshStandardMaterial color="#fffaf5" metalness={0.4} roughness={0.3} />
            </mesh>
          </group>
        )}
        <Html position={[0, 1.85, 0]} center distanceFactor={11} style={{ pointerEvents: "none" }}>
          <div className="world-place-label"><span>{item.subtitle}</span><strong>{item.title}</strong></div>
        </Html>
      </Float>
      <mesh position={[0, -0.9, 0]}><cylinderGeometry args={[0.26, 0.42, 0.22, 32]} /><meshStandardMaterial color="#b7a4c4" roughness={0.55} /></mesh>
    </group>
  );
}

function DotCharacter({ positionRef }: { positionRef: React.MutableRefObject<THREE.Vector3> }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.position.lerp(positionRef.current, 1 - Math.exp(-delta * 7));
    group.current.position.y = 0.24 + Math.sin(performance.now() * 0.0018) * 0.035;
    group.current.rotation.y += delta * 0.12;
  });
  return (
    <group ref={group}>
      <mesh castShadow>
        <icosahedronGeometry args={[0.3, 2]} />
        <meshPhysicalMaterial color="#8a70a4" metalness={0.18} roughness={0.24} clearcoat={1} clearcoatRoughness={0.16} />
      </mesh>
      <mesh position={[0, 0.02, 0.285]}>
        <sphereGeometry args={[0.055, 20, 20]} />
        <meshBasicMaterial color="#fff8ef" />
      </mesh>
      <pointLight position={[0, 0.1, 0.45]} intensity={0.5} distance={2.2} color="#d9c8ec" />
      <mesh position={[0, -0.33, 0]}>
        <torusGeometry args={[0.25, 0.018, 8, 48]} />
        <meshStandardMaterial color="#c7b1d8" emissive="#c7b1d8" emissiveIntensity={0.18} />
      </mesh>
    </group>
  );
}

function WorldScene({ onSelect }: { onSelect: (target: string, title: string) => void }) {
  const dot = useRef(new THREE.Vector3(0, 0.24, 1.6));
  const keys = useRef<Record<string, boolean>>({});
  const cameraTarget = useRef(new THREE.Vector3(0, 8, 13));
  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)) {
        event.preventDefault();
        keys.current[key] = true;
      }
    };
    const up = (event: KeyboardEvent) => { keys.current[event.key.toLowerCase()] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);
  useFrame(({ camera }, delta) => {
    const key = keys.current;
    const speed = 3.1 * delta;
    if (key.w || key.arrowup) dot.current.z -= speed;
    if (key.s || key.arrowdown) dot.current.z += speed;
    if (key.a || key.arrowleft) dot.current.x -= speed;
    if (key.d || key.arrowright) dot.current.x += speed;
    dot.current.x = THREE.MathUtils.clamp(dot.current.x, -7.4, 7.4);
    dot.current.z = THREE.MathUtils.clamp(dot.current.z, -6.2, 8.5);
    cameraTarget.current.set(dot.current.x, 8.2, dot.current.z + 11.5);
    camera.position.lerp(cameraTarget.current, 1 - Math.exp(-delta * 1.8));
    camera.lookAt(dot.current.x, 0.1, dot.current.z - 1.6);
  });
  return (
    <>
      <color attach="background" args={["#f8f3ee"]} />
      <fog attach="fog" args={["#f8f3ee", 18, 37]} />
      <ambientLight intensity={1.15} />
      <hemisphereLight args={["#fffaf5", "#b5a5bb", 1.1]} />
      <directionalLight position={[7, 12, 5]} intensity={2.15} castShadow />
      <Sparkles count={55} scale={[25, 7, 25]} size={1.4} speed={0.12} color="#b9a8c9" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.08, 0]} receiveShadow>
        <planeGeometry args={[34, 34]} />
        <meshStandardMaterial color="#eee8ef" roughness={1} />
      </mesh>
      <gridHelper args={[34, 34, "#d9cedd", "#e5dce7"]} position={[0, -1.04, 0]} />
      {destinations.map((item) => <Destination key={item.target} item={item} onSelect={onSelect} />)}
      <mesh position={[0, -0.9, -1.9]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 9]} />
        <meshStandardMaterial color="#e2d8e7" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.9, 4.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.3, 8]} />
        <meshStandardMaterial color="#e2d8e7" roughness={0.9} />
      </mesh>
      <DotCharacter positionRef={dot} />
    </>
  );
}

export default function PortfolioWorld({ onClose, onNavigate }: { onClose: () => void; onNavigate: (target: string, title: string) => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div className="portfolio-world-overlay" role="dialog" aria-modal="true" aria-label="Explore Riya's portfolio world">
      <div className="portfolio-world-topbar">
        <div><span className="world-live-dot" /><strong>RIYA SHAH / THE PORTFOLIO WORLD</strong><small>Move through the spaces. Select a destination to explore.</small></div>
        <button type="button" onClick={onClose} aria-label="Exit portfolio world"><X size={17} /> Exit</button>
      </div>
      <Canvas camera={{ position: [0, 8, 13], fov: 43 }} shadows dpr={[1, 1.35]}>
        <WorldScene onSelect={onNavigate} />
      </Canvas>
      <div className="portfolio-world-controls">
        <span><Move size={14} /> WASD / arrow keys to move</span>
        <span><MousePointer2 size={14} /> Select an architectural marker to enter</span>
      </div>
      <div className="portfolio-world-recruiter">
        <a href="/work">View selected work <ArrowUpRight size={14} /></a>
      </div>
      <div className="portfolio-world-mobile">
        <button aria-label="Move forward" onPointerDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }))} onPointerUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowUp" }))} onPointerLeave={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowUp" }))}>↑</button>
        <div>
          <button aria-label="Move left" onPointerDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }))} onPointerUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowLeft" }))} onPointerLeave={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowLeft" }))}>←</button>
          <button aria-label="Move right" onPointerDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }))} onPointerUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowRight" }))} onPointerLeave={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowRight" }))}>→</button>
        </div>
        <button aria-label="Move backward" onPointerDown={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }))} onPointerUp={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowDown" }))} onPointerLeave={() => window.dispatchEvent(new KeyboardEvent("keyup", { key: "ArrowDown" }))}>↓</button>
      </div>
    </div>
  );
}
